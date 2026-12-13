import { useEffect, useRef } from 'react'
import { contact, kitchen } from '../../content'
import { BUSINESS } from '../../lib/business'
import { clamp, easeOutCubic, lerp, sstep } from '../../lib/math'
import { useReducedMotion } from '../../lib/useReducedMotion'
import { Emphasis } from '../Emphasis'
import './Kitchen.css'

/** The WhatsApp chat, opening with a first message in the page's language */
const WHATSAPP = BUSINESS.phone.replace(/\D/g, '')
const whatsapp = WHATSAPP && `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(contact.whatsapp.message)}`

/** The kitchen photo (public/hero/chef-*.jpg): its size ratio, and where the oven's fire burns in it */
const CHEF = { ratio: 2400 / 1817, oven: { x: 0.546, y: 0.402 }, mouth: 0.17 }
/** The fire in the dark (public/hero/fire.mp4, a loop made from the same oven's photo):
 *  where its flames are, and how wide */
const FIRE = { ratio: 800 / 600, flame: { x: 0.51, y: 0.5 }, width: 0.24 }
/** The flames' size against the oven's mouth (times ZOOM at the start): a small fire alone in the dark */
const FIRE_SIZE = 0.63
/** How much bigger the scene starts, before the camera pulls back */
const ZOOM = 1.5
/** Where the fire starts, across the scene box (wide screens, phones): off the right edge */
const FIRE_AT = { wide: 0.46, narrow: 0.5 }

/** The three dishes, the triangle in the middle. Their photos' black is the page's own
 *  (repainted from the edges in), so they sit on the page with no frame and no mask */
const PLATES = [
  { src: '/hero/plate-risotto.jpg', spin: -70 },
  { src: '/hero/plate-joue.jpg', spin: 50 },
  { src: '/hero/plate-pizza.jpg', spin: -40 },
]

/** Phones and portrait tablets: the photo on top, the words under it */
const NARROW = '(max-width: 899px)'

/**
 * The restaurant hero, a scroll stage (Kitchen.css sets its height). Its sticky child fills the
 * screen; the scroll through the stage (0 → 1) plays the sequence:
 *   1. a fire in the dark, the title beside it;
 *   2. the camera pulls back: the fire becomes the oven's, and the kitchen opens around it;
 *   3. the kitchen steps back and three dishes are served, frameless, on the black.
 * Every frame is applied by hand (no re-renders); only transforms, opacity and a clip move.
 */
export function Kitchen() {
  const reduced = useReducedMotion()
  const stageRef = useRef<HTMLElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduced) return
    const stage = stageRef.current!
    const sticky = stickyRef.current!
    const scene = sticky.querySelector<HTMLElement>('.kitchen__scene')!
    // The kitchen photo's frame: moved and revealed as one
    const view = sticky.querySelector<HTMLElement>('.kitchen__view')!
    const fire = sticky.querySelector<HTMLElement>('.kitchen__fire')!
    const copy = sticky.querySelector<HTMLElement>('.kitchen__copy')!
    const hint = sticky.querySelector<HTMLElement>('.kitchen__hint')!
    const plates = [...sticky.querySelectorAll<HTMLElement>('.kitchen__plate')]
    const caption = sticky.querySelector<HTMLElement>('.kitchen__caption')!
    const narrow = window.matchMedia(NARROW)

    // The flames: a muted loop, playing only while they can be seen
    const video = fire.querySelector('video')!
    video.muted = true
    const playing = (on: boolean) => {
      if (on && video.paused) video.play().catch(() => undefined)
      else if (!on && !video.paused) video.pause()
    }

    /** Where the oven is in the scene box, and how far its farthest corner is (px) */
    let oven = { x: 0, y: 0 }
    let reach = 0
    /** How far the scene starts shifted (px), so the fire burns well inside the box */
    let shift = 0

    /** Lays both photos out by hand (a "cover" fit), so the oven's place in them is known */
    const layout = () => {
      const w = scene.clientWidth
      const h = scene.clientHeight
      const iw = Math.max(w, h * CHEF.ratio)
      const ih = iw / CHEF.ratio
      // Wide screens: the photo starts at its left edge (the face) and loses the slicer on the
      // right; phones shift it a little, to keep the face and the oven both in the frame
      const left = clamp(-(narrow.matches ? 0.16 : 0) * iw, w - iw, 0)
      const top = clamp(-(narrow.matches ? 0.02 : 0) * ih, h - ih, 0)
      oven = { x: left + CHEF.oven.x * iw, y: top + CHEF.oven.y * ih }
      reach = Math.hypot(Math.max(oven.x, w - oven.x), Math.max(oven.y, h - oven.y))
      Object.assign(view.style, {
        left: `${left}px`,
        top: `${top}px`,
        width: `${iw}px`,
        height: `${ih}px`,
        transformOrigin: `${oven.x - left}px ${oven.y - top}px`,
      })
      // The fire, centred on the oven's mouth and sized against it
      const fw = (FIRE_SIZE * iw * CHEF.mouth) / FIRE.width
      const fh = fw / FIRE.ratio
      const fl = oven.x - FIRE.flame.x * fw
      const ft = oven.y - FIRE.flame.y * fh
      Object.assign(fire.style, {
        left: `${fl}px`,
        top: `${ft}px`,
        width: `${fw}px`,
        height: `${fh}px`,
        transformOrigin: `${oven.x - fl}px ${oven.y - ft}px`,
      })
      shift = w * (narrow.matches ? FIRE_AT.narrow : FIRE_AT.wide) - oven.x
    }

    /** The sequence's scroll: the stage, less the pinned screen and the last one (the print's) */
    const length = () => stage.offsetHeight - 2 * sticky.offsetHeight
    const progress = () => clamp(-stage.getBoundingClientRect().top / Math.max(1, length()))
    /** 0 → 1 over the last screen, as the "Qui suis-je" print slides over the pinned view */
    const cover = () => clamp((-stage.getBoundingClientRect().top - length()) / Math.max(1, sticky.offsetHeight))

    const apply = (p: number) => {
      // 1 → 2: the camera pulls back out of the oven, and the kitchen opens in a circle from
      // its mouth.
      // The fire starts further left, and drifts to its place in the oven as the view widens
      const open = easeOutCubic(sstep(0.02, 0.42, p))
      const zoom = lerp(ZOOM, 1, open)
      const move = `translateX(${(shift * (1 - open)).toFixed(1)}px) scale(${zoom.toFixed(4)})`
      view.style.transform = move
      view.style.clipPath =
        open < 0.999 ? `circle(${((open * reach) / zoom).toFixed(1)}px at ${view.style.transformOrigin})` : 'none'
      fire.style.transform = move
      // It hands over to the oven's own fire while the view is still opening, never lingering
      // large over the kitchen
      const fireLeft = 1 - sstep(0.2, 0.62, open)
      fire.style.opacity = String(fireLeft)
      playing(fireLeft > 0.01)

      // 2 → 3: the kitchen steps back into the dark, the title leaves, the dishes come in
      const back = sstep(0.5, 0.64, p)
      // All the way out: the dishes land on the bare black, with no frame around them
      scene.style.opacity = String(1 - back)
      scene.style.visibility = back > 0.999 ? 'hidden' : ''
      copy.style.opacity = String(1 - back)
      // Wide screens: the words start a little further in, and give the kitchen room as it opens
      const inset = narrow.matches ? 0 : window.innerWidth * 0.035 * (1 - open)
      copy.style.transform = `translate(${inset.toFixed(1)}px, ${(-24 * back).toFixed(1)}px)`
      copy.style.visibility = back > 0.99 ? 'hidden' : ''
      hint.style.opacity = String(1 - sstep(0.02, 0.1, p))

      plates.forEach((plate, i) => {
        const t = easeOutCubic(sstep(0.56 + i * 0.07, 0.8 + i * 0.07, p))
        // Served from below, turning as it lands, and still turning slowly with the scroll
        const turn = (1 - t) * PLATES[i].spin + (p - 1) * 24 * (i % 2 ? -1 : 1)
        plate.style.opacity = String(sstep(0, 0.35, t))
        plate.style.transform = `translateY(${((1 - t) * 70).toFixed(2)}vh) rotate(${turn.toFixed(2)}deg)`
      })
      const said = sstep(0.84, 0.96, p)
      caption.style.opacity = String(said)
      caption.style.transform = `translateY(${((1 - said) * 16).toFixed(1)}px)`
    }

    let current = progress()
    let raf = 0
    // Smoothly chase the real scroll position; apply() depends only on p, so it plays both ways
    const tick = () => {
      raf = 0
      const target = progress()
      current += (target - current) * 0.14
      if (Math.abs(target - current) < 0.0004) current = target
      apply(current)
      sticky.style.setProperty('--cover', cover().toFixed(3))
      if (current !== target) raf = requestAnimationFrame(tick)
    }
    const request = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const resize = new ResizeObserver(() => {
      layout()
      apply(current)
    })
    resize.observe(scene)
    layout()
    apply(current)
    sticky.style.setProperty('--cover', cover().toFixed(3))
    sticky.classList.add('kitchen__sticky--live')
    window.addEventListener('scroll', request, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      resize.disconnect()
      video.pause()
      window.removeEventListener('scroll', request)
      sticky.classList.remove('kitchen__sticky--live')
    }
  }, [reduced])

  return (
    <section className={`kitchen${reduced ? ' kitchen--static' : ''}`} ref={stageRef} aria-label={kitchen.label}>
      <div className="kitchen__sticky" ref={stickyRef}>
        <div className="kitchen__scene">
          <div className="kitchen__fire" aria-hidden="true">
            <video src="/hero/fire.mp4" poster="/hero/fire-poster.jpg" width={800} height={600} muted loop playsInline autoPlay preload="auto" />
          </div>
          <div className="kitchen__view">
            <img
              className="kitchen__chef"
              src="/hero/chef-1200.jpg"
              srcSet="/hero/chef-1200.jpg 1200w, /hero/chef-2400.jpg 2400w"
              sizes="(max-width: 899px) 160vw, 120vw"
              alt={kitchen.chefAlt}
              width={2400}
              height={1817}
            />
          </div>
        </div>

        <header className="kitchen__copy">
          <h1 className="kitchen__title">
            <Emphasis text={kitchen.title} className="kitchen__title-main" />
          </h1>
          <p className="kitchen__sub">{kitchen.sub}</p>
          <div className="kitchen__actions">
            <a className="kitchen__button kitchen__button--primary" href="#services">
              {kitchen.packs}
            </a>
            {whatsapp && (
              <a className="kitchen__button" href={whatsapp} target="_blank" rel="noreferrer">
                {kitchen.whatsapp}
              </a>
            )}
          </div>
        </header>

        <p className="kitchen__hint mono" aria-hidden="true">
          {kitchen.hint} <span>↓</span>
        </p>

        <div className="kitchen__served">
          <div className="kitchen__plates">
            {PLATES.map((plate, i) => (
              <img
                key={plate.src}
                className="kitchen__plate"
                src={plate.src}
                alt={kitchen.plates[i]}
                width={900}
                height={900}
                loading="lazy"
              />
            ))}
          </div>
          <div className="kitchen__caption">
            <h2 className="kitchen__caption-title">{kitchen.platesTitle}</h2>
            <p className="kitchen__caption-text">{kitchen.platesText}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
