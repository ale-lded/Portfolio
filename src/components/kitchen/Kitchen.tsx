import { useEffect, useRef } from 'react'
import { kitchen } from '../../content'
import { clamp, easeOutCubic, sstep } from '../../lib/math'
import { useReducedMotion } from '../../lib/useReducedMotion'
import { Emphasis } from '../Emphasis'
import './Kitchen.css'

/** The kitchen photo (public/hero/chef-*.jpg): its size ratio */
const CHEF = { ratio: 2400 / 1817 }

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
 *   1. one photo, Alessio at the oven, the title beside it (it settles in once, on load);
 *   2. the kitchen steps back and three dishes are served, frameless, on the black.
 * Every frame is applied by hand (no re-renders); only transforms and opacity move.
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
    const copy = sticky.querySelector<HTMLElement>('.kitchen__copy')!
    const hint = sticky.querySelector<HTMLElement>('.kitchen__hint')!
    const plates = [...sticky.querySelectorAll<HTMLElement>('.kitchen__plate')]
    const caption = sticky.querySelector<HTMLElement>('.kitchen__caption')!
    const narrow = window.matchMedia(NARROW)

    /** Lays the photo out by hand (a "cover" fit), framed on the face and the oven */
    const layout = () => {
      const w = scene.clientWidth
      const h = scene.clientHeight
      const iw = Math.max(w, h * CHEF.ratio)
      const ih = iw / CHEF.ratio
      // Wide screens: the photo starts at its left edge (the face) and loses the slicer on the
      // right; phones shift it a little, to keep the face and the oven both in the frame
      const left = clamp(-(narrow.matches ? 0.16 : 0) * iw, w - iw, 0)
      const top = clamp(-(narrow.matches ? 0.02 : 0) * ih, h - ih, 0)
      Object.assign(view.style, { left: `${left}px`, top: `${top}px`, width: `${iw}px`, height: `${ih}px` })
    }

    /** The sequence's scroll: the stage, less the pinned screen and the last one (the next section's) */
    const length = () => stage.offsetHeight - 2 * sticky.offsetHeight
    const progress = () => clamp(-stage.getBoundingClientRect().top / Math.max(1, length()))
    /** 0 → 1 over the last screen, as the next section slides over the pinned view */
    const cover = () => clamp((-stage.getBoundingClientRect().top - length()) / Math.max(1, sticky.offsetHeight))

    const apply = (p: number) => {
      // 1 → 2: the kitchen steps back into the dark, the title leaves, the dishes come in
      const back = sstep(0.06, 0.3, p)
      // All the way out: the dishes land on the bare black, with no frame around them
      scene.style.opacity = String(1 - back)
      scene.style.visibility = back > 0.999 ? 'hidden' : ''
      view.style.transform = `scale(${(1 - 0.05 * back).toFixed(4)})`
      copy.style.opacity = String(1 - back)
      copy.style.transform = `translateY(${(-24 * back).toFixed(1)}px)`
      copy.style.visibility = back > 0.99 ? 'hidden' : ''
      hint.style.opacity = String(1 - sstep(0.01, 0.08, p))

      plates.forEach((plate, i) => {
        const t = easeOutCubic(sstep(0.16 + i * 0.12, 0.6 + i * 0.12, p))
        // Served from below, turning as it lands, and still turning slowly with the scroll
        const turn = (1 - t) * PLATES[i].spin + (p - 1) * 24 * (i % 2 ? -1 : 1)
        plate.style.opacity = String(sstep(0, 0.35, t))
        plate.style.transform = `translateY(${((1 - t) * 70).toFixed(2)}vh) rotate(${turn.toFixed(2)}deg)`
      })
      const said = sstep(0.74, 0.92, p)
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
      window.removeEventListener('scroll', request)
      sticky.classList.remove('kitchen__sticky--live')
    }
  }, [reduced])

  return (
    <section className={`kitchen${reduced ? ' kitchen--static' : ''}`} ref={stageRef} aria-label={kitchen.label}>
      <div className="kitchen__sticky" ref={stickyRef}>
        <div className="kitchen__scene">
          <div className="kitchen__view">
            <img
              className="kitchen__chef"
              src="/hero/chef-1200.jpg"
              srcSet="/hero/chef-1200.jpg 1200w, /hero/chef-2400.jpg 2400w"
              sizes="(max-width: 899px) 160vw, 120vw"
              fetchPriority="high"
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
          <p className="kitchen__text">{kitchen.text}</p>
          <div className="kitchen__actions">
            <a className="kitchen__button kitchen__button--primary" href="#contact">
              {kitchen.cta}
            </a>
            <a className="kitchen__button" href="#services">
              {kitchen.packs}
            </a>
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
