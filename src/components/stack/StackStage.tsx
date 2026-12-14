import { useEffect, useRef, type CSSProperties } from 'react'
import { stack } from '../../content'
import { clamp, lerp, sstep } from '../../lib/math'
import { Spotlight } from '../../lib/spotlight'
import { useReducedMotion } from '../../lib/useReducedMotion'
import { PhaseIndicator } from '../PhaseIndicator'
import { PodiumLight } from '../PodiumLight'
import { LayerArt } from './LayerArt'
import { layerTime, LayerPanel, plateMove, plateNameOpacity, STAND_SPOT } from './layerFx'
import { fromCamera, projectOnPlate, type View } from './project'
import { CAMERA, focusOf, layerT, S, SNAP_POINTS, STACK_PHASES, STACK_VH, timelineAt } from './timeline'
import './Stack.css'

const LAYERS = stack.skills.length
/** Thickness of a plate, px. Also the gap left between plates once compressed. */
const THICKNESS = 12
/** Pillars are drawn at this length and scaled to the current gap */
const PILLAR = 100
/** Space between the rows while they are still a flat list */
const ROW_GAP = 8
const DEG = Math.PI / 180

/**
 * The second scroll stage, between the formulas and the questions. The skills start as
 * a plain list, fold into an isometric pile of plates, explode so each layer can be
 * read on its own (one at a time, same choreography, see layerFx.ts), then compress
 * into a single block.
 *
 * Same contract as Stage: React builds the structure once, then every frame is a
 * pure function of scroll progress applied imperatively, so it plays backwards too.
 * The 3D is plain CSS (preserve-3d). Opacity, filters and clip-paths only ever go on
 * leaf faces: on a preserve-3d container they would flatten the scene.
 */
/**
 * Past the stack to the questions after it, without playing it: one jump. The stage sees
 * itself finished and left behind, so its latch freezes it on the last frame and collapses
 * it, keeping the next section in place (scrolling back up passes the finished stack).
 * A smooth scroll here would be cut short by that collapse.
 */
function skipStack() {
  const next = document.getElementById('faq')
  if (!next) return
  window.scrollTo({ top: next.getBoundingClientRect().top + window.scrollY, behavior: 'instant' })
}

export function StackStage() {
  const reduced = useReducedMotion()
  const stageRef = useRef<HTMLElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<HTMLDivElement>(null)
  const groupRef = useRef<HTMLDivElement>(null)
  const phaseRef = useRef<HTMLDivElement>(null)
  const skipRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (reduced) return
    const stage = stageRef.current!
    const sticky = stickyRef.current!
    const scene = sceneRef.current!
    const group = groupRef.current!
    const phase = phaseRef.current!
    const phaseLabel = phase.querySelector<HTMLElement>('.phase__label')!
    const phaseFill = phase.querySelector<HTMLElement>('.phase__fill')!
    const skip = skipRef.current!
    const introOutro = [...sticky.querySelectorAll<HTMLElement>('.stack__panel--intro, .stack__panel--outro')]
    const panels = [...sticky.querySelectorAll<HTMLElement>('.stack__panel--layer')].map((el) => new LayerPanel(el))
    const shadow = group.querySelector<HTMLElement>('.stack__shadow')!
    const plates = [...group.querySelectorAll<HTMLElement>('.plate')].map((el) => ({
      el,
      face: el.querySelector<HTMLElement>('.plate__face')!,
      name: el.querySelector<HTMLElement>('.plate__name')!,
      shade: el.querySelector<HTMLElement>('.plate__shade')!,
      front: el.querySelector<HTMLElement>('.plate__edge--front')!,
      side: el.querySelector<HTMLElement>('.plate__edge--side')!,
      pillars: [...el.querySelectorAll<HTMLElement>('.plate__pillar')].map((pillar) => ({
        el: pillar,
        /** Front pillars follow the plate's lower edge while it opens */
        front: pillar.matches('.plate__pillar--bl, .plate__pillar--br'),
      })),
    }))

    // Measured on build: plate size, header strip, widest gap that fits, layout anchors
    let W = 0
    let H = 0
    let rowH = 0
    let maxGap = 0
    let compact = false
    let origin = { x: 0, y: 0 }
    /** The plate title's box in plate coordinates (same for every plate) */
    const title = { x: 0, y: 0, w: 0, h: 0 }

    const build = () => {
      const first = plates[0]
      W = first.el.offsetWidth
      H = first.el.offsetHeight
      // Header strip plus the face's 1px top border: the clip lands right under the divider
      const head = first.el.querySelector<HTMLElement>('.plate__head')!
      rowH = head.offsetHeight + 1
      title.x = first.name.offsetLeft + 1
      title.y = first.name.offsetTop + 1
      title.w = first.name.offsetWidth
      title.h = first.name.offsetHeight
      compact = sticky.clientWidth < 960

      // Screen height of one tilted plate, then spread the rest of the room between the gaps
      const rx = CAMERA.rx * DEG
      const rz = Math.abs(CAMERA.rzStart) * DEG
      const plateOnScreen = (W * Math.sin(rz) + H * Math.cos(rz)) * Math.cos(rx)
      const room = sticky.clientHeight * (compact ? 0.5 : 0.7)
      maxGap = clamp((room - plateOnScreen) / ((LAYERS - 1) * Math.sin(rx)), THICKNESS * 3, H * 0.6)

      const box = sticky.getBoundingClientRect()
      const at = scene.getBoundingClientRect()
      origin = { x: at.left - box.left, y: at.top - box.top }
      for (const panel of panels) panel.measure(box)
    }

    // Pointer parallax: a few degrees of tilt, chased with inertia like the follow-spot
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    // Same follow-spot as the hero, with its slow, heavy spring; on touch it leans toward the finger
    const spotlight = new Spotlight({ root: sticky })
    const tilt = { x: 0, z: 0, tx: 0, tz: 0 }

    /** scroll: progress through the real stage. p: time on the reference timeline. */
    const apply = (scroll: number) => {
      const p = timelineAt(scroll)
      const fold = sstep(S.fold[0], S.fold[1], p)
      const open = sstep(S.open[0], S.open[1], p)
      const explode = sstep(S.explode[0], S.explode[1], p)
      const compress = sstep(S.compress[0], S.compress[1], p)
      const sweep = sstep(S.sweep[0], S.sweep[1], p)

      const rx = CAMERA.rx * fold + tilt.x * fold
      const rz = lerp(0, CAMERA.rzStart, fold) + (CAMERA.rzEnd - CAMERA.rzStart) * sweep + tilt.z * fold

      group.style.transform = `rotateX(${rx.toFixed(3)}deg) rotateZ(${rz.toFixed(3)}deg)`
      const view: View = { rx, rz, perspective: CAMERA.perspective, ox: origin.x, oy: origin.y }

      // Pile → exploded → compressed: the plates end up touching
      const gap = lerp(lerp(THICKNESS * 1.6, maxGap, explode), THICKNESS, compress)
      const visibleH = lerp(rowH, H, open)
      // Lit layers only matter between the explosion and the compression
      const focusPhase = sstep(S.explode[1] - 0.04, S.explode[1], p) * (1 - sstep(S.compress[0] - 0.01, S.compress[0] + 0.02, p))
      const free = 1 - compress

      // Where every plate is this frame
      const ts = plates.map((_, i) => layerTime(layerT(i, p)))
      const moves = ts.map((t) => plateMove(t, H))
      // A standing plate goes to a fixed spot in front of the camera, whatever the stack's angle
      // and whichever layer it is, so every layer is read in the same place; centred on phones
      const standSpot = fromCamera(view, {
        x: compact ? 0 : STAND_SPOT.x * W,
        y: STAND_SPOT.y * H,
        z: STAND_SPOT.depth * W,
      })
      const pos = moves.map((move, i) => {
        // Keep the visible part of each plate centred while it opens downward
        let ty = lerp((i - (LAYERS - 1) / 2) * (rowH + ROW_GAP), 0, fold) + (H - visibleH) / 2 + move.pull * free
        let tx = 0
        let tz = ((LAYERS - 1) / 2 - i) * gap * fold
        const stand = move.stand * free
        if (stand > 0) {
          tx = lerp(tx, standSpot.x, stand)
          ty = lerp(ty, standSpot.y, stand)
          tz = lerp(tz, standSpot.z, stand)
        }
        return { tx, ty, tz, face: move.face * free }
      })

      plates.forEach((plate, i) => {
        const { tx, ty, tz, face } = pos[i]
        const act = focusOf(ts[i])
        // Turning to face the viewer = undoing the group's rotation, partially
        const turn = face > 0.001 ? ` rotateZ(${(-rz * face).toFixed(3)}deg) rotateX(${(-rx * face).toFixed(3)}deg)` : ''
        plate.el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, ${tz.toFixed(2)}px)${turn}`

        plate.face.style.clipPath = `inset(0 0 ${(H - visibleH).toFixed(2)}px 0 round 6px)`
        plate.el.style.setProperty('--act', act.toFixed(3))
        plate.shade.style.opacity = ((1 - act) * 0.55 * focusPhase).toFixed(3)
        plate.name.style.opacity = plateNameOpacity(ts[i]).toFixed(3)

        plate.front.style.transform = `translateY(${visibleH.toFixed(2)}px) rotateX(-90deg)`
        plate.front.style.opacity = fold.toFixed(3)
        plate.side.style.transform = `rotateY(90deg) scaleY(${(visibleH / H).toFixed(4)})`
        plate.side.style.opacity = fold.toFixed(3)

        // Pillars hang from the corners down to the next plate, wherever it is right now
        const pillarLen = i < LAYERS - 1 ? Math.max(0, tz - pos[i + 1].tz - THICKNESS) : 0
        // Pillars fade while either end of them has left the stack
        const attached = 1 - Math.max(moves[i].detach, moves[i + 1]?.detach ?? 0)
        const pillarA = explode * free * attached
        const hang = `translateZ(${-THICKNESS}px) rotateX(-90deg) scaleY(${(pillarLen / PILLAR).toFixed(4)})`
        for (const pillar of plate.pillars) {
          pillar.el.style.transform = pillar.front ? `translateY(${(visibleH - H).toFixed(2)}px) ${hang}` : hang
          pillar.el.style.opacity = pillarA.toFixed(3)
        }
      })

      const bottomZ = -((LAYERS - 1) / 2) * gap * fold
      shadow.style.transform = `translate3d(-50%, -50%, ${(bottomZ - THICKNESS - 24).toFixed(2)}px)`
      shadow.style.opacity = (fold * 0.9).toFixed(3)

      // A point of plate i, in its own coordinates (top-left origin), on screen
      const onScreen = (i: number, x: number, y: number) => projectOnPlate(view, pos[i], x - W / 2, y - H / 2)

      // Layer panels: each title starts its flight from where it is printed on its plate
      const midY = title.y + title.h / 2
      panels.forEach((panel, i) => {
        panel.update(ts[i], {
          from: onScreen(i, title.x, midY),
          to: onScreen(i, title.x + title.w, midY),
        })
      })

      // Intro and outro copy
      const introA = 1 - sstep(S.introOut[0], S.introOut[1], p)
      const outroA = sstep(S.outroIn[0], S.outroIn[1], p)
      ;[introA, outroA].forEach((o, k) => {
        const panel = introOutro[k]
        panel.style.opacity = o.toFixed(3)
        panel.style.transform = o < 1 ? `translateY(${((1 - o) * 14).toFixed(2)}px)` : ''
        panel.style.pointerEvents = o > 0.001 ? '' : 'none'
      })

      // Light comes up as the stack assembles and flares when it is complete.
      // While the stage is still sliding in from below it stays dim, so its top edge never shows.
      const entering = sstep(0.3, 1, 1 - stage.getBoundingClientRect().top / window.innerHeight)
      const light = (0.5 + 0.5 * sstep(0.04, 0.3, p) + 0.2 * compress) * entering
      sticky.style.setProperty('--light', light.toFixed(3))

      phase.style.opacity = String(sstep(0.03, 0.08, p))
      // The way out: there once the stack starts moving, gone as it completes
      const skipA = sstep(0.03, 0.08, p) * (1 - sstep(0.9, 0.96, p))
      skip.style.opacity = skipA.toFixed(3)
      skip.style.visibility = skipA > 0.01 ? 'visible' : 'hidden'
      phaseFill.style.transform = `scaleX(${p.toFixed(4)})`
      const label = STACK_PHASES.find(([end]) => p < end)![1]
      if (phaseLabel.textContent !== label) phaseLabel.textContent = label
    }

    // Measured against the pinned scene (100vh), not window.innerHeight: on phones the
    // browser's toolbar changes innerHeight as it shows and hides, which would shift the
    // whole sequence by a few percent each time the visitor touches the screen
    const progress = () => {
      const total = stage.offsetHeight - sticky.offsetHeight
      return total > 0 ? clamp(-stage.getBoundingClientRect().top / total) : 0
    }

    /**
     * One-way latch. Scrubbing back and forth works while the sequence is in progress, but
     * once it is complete and the visitor has moved on to the next section, the stage locks
     * on its final frame and collapses to a single screen, so scrolling back up passes the
     * finished stack instead of replaying it in reverse. It re-arms once the stage is out of
     * view below the viewport: scrolling down into it again plays it from the start.
     */
    let latched = false
    let collapsed = false
    let collapseTimer = 0

    /**
     * Shrinks the finished stage to one screen. Only done once scrolling has come to
     * rest: changing the page height in the middle of a smooth scroll (a nav link, say)
     * would cut that scroll short.
     */
    const collapse = () => {
      if (!latched || collapsed) return
      const r = stage.getBoundingClientRect()
      if (r.bottom > window.innerHeight - 1) return
      // The sticky is already resting at the bottom of the stage, exactly where it sits in
      // the collapsed stage, so keeping the next section in place makes the swap invisible.
      const next = stage.nextElementSibling as HTMLElement | null
      const before = next?.getBoundingClientRect().top ?? 0
      stage.classList.add('stack--done')
      collapsed = true
      const after = next?.getBoundingClientRect().top ?? 0
      if (after !== before) window.scrollBy({ top: after - before, behavior: 'instant' })
      lastY = window.scrollY
    }

    const updateLatch = () => {
      const r = stage.getBoundingClientRect()
      if (!latched && progress() >= 1 && r.bottom < window.innerHeight - 1) {
        // Finished and moving on: freeze on the final frame
        latched = true
        current = 1
        velocity = 0
        apply(1)
      } else if (latched && r.top >= window.innerHeight) {
        // Out of view below: re-arm. Height changes below the viewport move nothing on screen.
        latched = false
        collapsed = false
        stage.classList.remove('stack--done')
        current = 0
        velocity = 0
        apply(0)
      }
      window.clearTimeout(collapseTimer)
      if (latched && !collapsed) collapseTimer = window.setTimeout(collapse, 180)
    }

    let current = progress()
    /** Speed of `current`, progress per second */
    let velocity = 0
    let raf = 0
    let lastFrame = 0
    let inView = false

    /**
     * Stiffness of the spring that chases the scroll, rad/s. Critically damped, so it never
     * overshoots on its own; unlike a plain per-frame lerp it keeps its speed between two
     * wheel steps, so a run of steps blends into one continuous motion instead of a staircase.
     */
    const SPRING = 9
    /** Time constant of the pointer tilt, s */
    const TILT_TAU = 0.27

    // The scene follows the scroll through a soft spring; time-based, so the same at any refresh rate
    const tick = (now: number) => {
      raf = 0
      // A long gap (first frame, background tab) counts as one ordinary frame
      const dt = lastFrame ? Math.min(now - lastFrame, 50) / 1000 : 1 / 60
      lastFrame = now
      const target = latched ? 1 : progress()
      velocity += (SPRING * SPRING * (target - current) - 2 * SPRING * velocity) * dt
      current += velocity * dt
      const settled = Math.abs(target - current) < 0.0002 && Math.abs(velocity) < 0.002
      if (settled) {
        current = target
        velocity = 0
      }
      const k = 1 - Math.exp(-dt / TILT_TAU)
      tilt.x += (tilt.tx - tilt.x) * k
      tilt.z += (tilt.tz - tilt.z) * k
      const tiltSettled = Math.abs(tilt.tx - tilt.x) < 0.01 && Math.abs(tilt.tz - tilt.z) < 0.01
      if (tiltSettled) {
        tilt.x = tilt.tx
        tilt.z = tilt.tz
      }
      apply(clamp(current))
      if (!settled || !tiltSettled) raf = requestAnimationFrame(tick)
      else lastFrame = 0
    }
    const request = () => {
      if (inView && !raf) raf = requestAnimationFrame(tick)
    }
    /**
     * Reading stops for wheel and trackpad, for fast gestures only. CSS snapping alone lets a
     * fast flick fly past several cards, so when a fast scroll crosses a card's stop the page
     * is held there: further wheel input (including trackpad momentum) is swallowed for at
     * least STOP_MIN ms, until the gesture goes quiet or STOP_MAX ms have passed. Reversing
     * direction releases at once. A slow scroll is never stopped or pulled: the visitor is
     * already reading at their own pace, and holding them there only makes the motion stutter.
     * Touch scrolling has no wheel events and is never stopped: the finger moves the
     * sequence in proportion, and the reading holds are long enough to be seen.
     */
    const STOP_MIN = 400
    const STOP_QUIET = 160
    const STOP_MAX = 900
    let stopStarted = 0
    let stopDir = 0
    let lastWheel = 0
    let lastY = window.scrollY
    /**
     * Recent wheel distance, px, decaying with a WHEEL_DECAY ms time constant: a rough
     * measure of how hard the visitor is scrolling. Past FAST (a share of the viewport)
     * the gesture counts as a flick.
     */
    let wheelEnergy = 0
    let wheelDir = 0
    const WHEEL_DECAY = 120
    const FAST = 0.35
    const isFast = () => wheelEnergy > window.innerHeight * FAST

    const stopAt = (y: number, dir: number) => {
      window.scrollTo({ top: y, behavior: 'instant' })
      lastY = y
      stopStarted = performance.now()
      stopDir = dir
    }

    /** The first stop between scroll positions a and b, in the direction of travel. */
    const stopBetween = (a: number, b: number) => {
      if (latched || a === b) return null
      const top = stage.getBoundingClientRect().top + window.scrollY
      const total = stage.offsetHeight - sticky.offsetHeight
      const ys = SNAP_POINTS.map((point) => top + point * total)
      if (b < a) ys.reverse()
      return ys.find((y) => (b > a ? a < y - 1 && b >= y : a > y + 1 && b <= y)) ?? null
    }

    const onWheel = (e: WheelEvent) => {
      // A modal is open over the page: the wheel belongs to it, not to the stops
      if (latched || !inView || e.ctrlKey || document.querySelector('dialog:modal')) return
      const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY
      if (!dy) return
      const now = performance.now()
      const dir = Math.sign(dy)
      const quiet = now - lastWheel
      lastWheel = now
      wheelEnergy = (dir === wheelDir ? wheelEnergy * Math.exp(-quiet / WHEEL_DECAY) : 0) + Math.abs(dy)
      wheelDir = dir
      if (stopStarted) {
        const held = now - stopStarted
        const release = dir !== stopDir || (held > STOP_MIN && quiet > STOP_QUIET) || held > STOP_MAX
        if (!release) {
          e.preventDefault()
          return
        }
        stopStarted = 0
      }
      if (!isFast()) return
      const y = window.scrollY
      const stop = stopBetween(y, y + dy)
      if (stop !== null) {
        e.preventDefault()
        stopAt(stop, dir)
      }
    }

    const onScroll = () => {
      // Smooth wheel scrolling can land past a stop between two wheel events: pull it back
      // (fast gestures only, like the stops themselves)
      const y = window.scrollY
      if (!stopStarted && performance.now() - lastWheel < 120 && isFast()) {
        const stop = stopBetween(lastY, y)
        if (stop !== null) stopAt(stop, Math.sign(y - lastY))
      }
      lastY = window.scrollY
      updateLatch()
      request()
    }

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      tilt.tx = (0.5 - e.clientY / window.innerHeight) * 6
      tilt.tz = (e.clientX / window.innerWidth - 0.5) * 8
      request()
    }

    // Only work while the stage is on screen
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      request()
    })

    let resizeTimer = 0
    const resizeObserver = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer)
      window.clearTimeout(collapseTimer)
      resizeTimer = window.setTimeout(() => {
        build()
        apply(current)
      }, 120)
    })

    build()
    updateLatch()
    apply(current)
    group.style.visibility = 'visible'

    // Text metrics and the pixel samples depend on the web fonts: measure again once they are in
    let alive = true
    document.fonts.ready.then(() => {
      if (!alive) return
      build()
      apply(current)
    })

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('wheel', onWheel, { passive: false })
    if (finePointer) window.addEventListener('pointermove', onPointer, { passive: true })
    io.observe(stage)
    resizeObserver.observe(sticky)

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      window.clearTimeout(resizeTimer)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('wheel', onWheel)
      stage.classList.remove('stack--done')
      window.removeEventListener('pointermove', onPointer)
      spotlight.dispose()
      io.disconnect()
      resizeObserver.disconnect()
    }
  }, [reduced])

  return (
    <section
      id="methode"
      className={`stack${reduced ? ' stack--static' : ''}`}
      ref={stageRef}
      aria-labelledby="stack-heading"
      style={{ '--stack-h': `${STACK_VH.toFixed(2)}vh` } as CSSProperties}
    >
      <div className="stack__sticky" ref={stickyRef}>
        <PodiumLight />

        <div className="stack__info">
          <p className="stack__label mono">{stack.label}</p>
          <div className="stack__panels">
            <div className="stack__panel stack__panel--intro">
              <h2 id="stack-heading" className="stack__heading">
                {stack.intro.heading}
              </h2>
              <p className="stack__text">{stack.intro.text}</p>
            </div>
            {/* The four steps, written here and nowhere else: the plates are their drawing */}
            <ol className="stack__steps">
              {stack.skills.map((skill, i) => (
                <li key={skill.name} className="stack__panel stack__panel--layer">
                  <p className="stack__count mono" aria-hidden="true">
                    <span>{String(i + 1).padStart(2, '0')}</span> / {String(LAYERS).padStart(2, '0')}
                  </p>
                  <h3 className="stack__name">{skill.name}</h3>
                  <p className="stack__text">{skill.detail}</p>
                </li>
              ))}
            </ol>
            <div className="stack__panel stack__panel--outro">
              <p className="stack__heading">{stack.outro.heading}</p>
              <p className="stack__text">{stack.outro.text}</p>
            </div>
          </div>
        </div>

        <div className="stack__scene" ref={sceneRef} aria-hidden="true">
          <div className="stack__group" ref={groupRef}>
            <div className="stack__shadow" />
            <div className="stack__layers">
              {stack.skills.map((skill, i) => (
                <div key={skill.name} className="plate">
                  <div className="plate__face">
                    <div className="plate__head">
                      <span className="plate__n mono">{String(i + 1).padStart(2, '0')}</span>
                      {/* Drawn by Stack.css, so the name is not in the page twice */}
                      <span className="plate__name" data-name={skill.name} />
                      {skill.note && <span className="plate__note mono">{skill.note}</span>}
                    </div>
                    <div className="plate__body">
                      <LayerArt index={i} />
                    </div>
                    <div className="plate__shade" />
                  </div>
                  <div className="plate__edge plate__edge--front" />
                  <div className="plate__edge plate__edge--side" />
                  {i < LAYERS - 1 &&
                    ['tl', 'tr', 'bl', 'br'].map((corner) => (
                      <span key={corner} className={`plate__pillar plate__pillar--${corner}`} />
                    ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <PhaseIndicator ref={phaseRef} label={STACK_PHASES[0][1]} />
        {!reduced && (
          <button type="button" className="stack__skip mono" ref={skipRef} onClick={skipStack}>
            {stack.skip} <span aria-hidden="true">↓</span>
          </button>
        )}
      </div>

    </section>
  )
}
