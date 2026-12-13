import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { training } from '../../content'
import { siteHref } from '../../lib/lang'
import { whatsappFor } from '../../lib/whatsapp'
import { Contact } from '../Contact'
import { Emphasis } from '../Emphasis'
import { Nav } from '../Nav'
import '../sections.css'
import './Training.css'

/** A photo of public/formation/, exported at 760 and 1400 px wide */
const srcSet = (src: string) => `${src}-760.jpg 760w, ${src}-1400.jpg 1400w`

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * The pizza and wood-fired oven training, its own page (formation-pizza/ and its
 * translations, src/training.tsx). Its own look, warmer than the home's: a serif voice,
 * a pizza turning in the dark, the approach lit word by word, the formulas and their full
 * programmes in tabs, the photos sliding past, how it goes and the questions.
 */
export function TrainingPage() {
  const [tab, setTab] = useState(training.formulas.items.find((f) => f.recommended)?.id ?? 'lancement')

  useReveal()

  const showProgramme = (id: string) => {
    setTab(id)
    document.getElementById('programme')?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' })
  }

  return (
    <>
      <span id="top" />
      <Nav links={training.nav.links} label={training.nav.label} />
      <main className="tr">
        <Hero />
        <Marquee />
        <Approach />
        <Who />
        <Formulas onProgramme={showProgramme} />
        <Programme tab={tab} setTab={setTab} />
        <Gallery />
        <Steps />
        <Faq />
        <WebCard />
        <Contact words={training.contact} />
      </main>
    </>
  )
}

/** Elements marked data-reveal rise into place the first time they come on screen */
function useReveal() {
  useEffect(() => {
    const root = document.documentElement
    if (reducedMotion() || !('IntersectionObserver' in window)) return
    root.classList.add('tr-motion')
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-in')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))
    return () => {
      observer.disconnect()
      root.classList.remove('tr-motion')
    }
  }, [])
}

/** Calls back on every animation frame while the page scrolls (and once at the start) */
function useScrollFrame(update: () => void) {
  const latest = useRef(update)
  useEffect(() => {
    latest.current = update
  })
  useEffect(() => {
    let frame = 0
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(() => ((frame = 0), latest.current()))
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])
}

/* ---------- The opening: the big serif title, and a pizza turning in the dark ---------- */

function Hero() {
  const { hero } = training
  const whatsapp = whatsappFor(training.contact.message)
  const disc = useRef<HTMLDivElement>(null)

  // The pizza turns as the page scrolls, like on the peel, on top of its own slow turn
  useScrollFrame(() => {
    if (disc.current && !reducedMotion()) disc.current.style.setProperty('--turn', `${window.scrollY * 0.09}deg`)
  })

  return (
    <header className="tr-hero">
      <div className="tr-hero__glow" aria-hidden="true" />
      <div className="tr-hero__disc" ref={disc}>
        <img
          src="/formation/disc-760.jpg"
          srcSet="/formation/disc-760.jpg 760w, /formation/disc-1400.jpg 1400w"
          sizes="(max-width: 960px) 110vw, 60vw"
          width={1400}
          height={1400}
          alt={hero.discAlt}
          fetchPriority="high"
        />
      </div>

      <div className="tr-hero__copy">
        <p className="tr-eyebrow mono">{hero.label}</p>
        <h1 className="tr-hero__title">
          <span className="tr-hero__title-main">{hero.title}</span>
          <span className="tr-hero__title-sub">{hero.sub}</span>
        </h1>
        <p className="tr-hero__text">{hero.text}</p>
        <div className="tr-hero__actions">
          <a className="tr-button tr-button--primary" href="#formulas">
            {hero.formulas} <span aria-hidden="true">↓</span>
          </a>
          {whatsapp && (
            <a className="tr-button" href={whatsapp} target="_blank" rel="noreferrer">
              {hero.whatsapp}
            </a>
          )}
        </div>
      </div>

      <dl className="tr-hero__facts">
        {hero.facts.map((fact) => (
          <div key={fact.label}>
            <dt className="tr-hero__fact-value">{fact.value}</dt>
            <dd>{fact.label}</dd>
          </div>
        ))}
      </dl>
    </header>
  )
}

/** The six words of the trade, sliding past in a band, twice so the loop never shows a gap */
function Marquee() {
  const words = training.marquee
  return (
    <div className="tr-marquee" aria-hidden="true">
      <div className="tr-marquee__track">
        {[0, 1].map((copy) => (
          <span key={copy} className="tr-marquee__run">
            {words.map((word) => (
              <span key={word} className="tr-marquee__word">
                {word}
                <span className="tr-marquee__dot">✦</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ---------- The approach: the statement lights up word by word as it scrolls past ---------- */

function Approach() {
  const { approach } = training
  const text = useRef<HTMLParagraphElement>(null)
  const words = approach.statement.split(' ')

  useScrollFrame(() => {
    const el = text.current
    if (!el) return
    if (reducedMotion()) return el.style.setProperty('--p', '1')
    const box = el.getBoundingClientRect()
    const vh = window.innerHeight
    // 0 when the text's top reaches 85 % of the screen, 1 when its foot reaches 45 %
    const p = (vh * 0.85 - box.top) / (box.height + vh * 0.4)
    el.style.setProperty('--p', String(Math.min(1, Math.max(0, p))))

  })

  return (
    <section className="tr-section tr-approach" aria-labelledby="tr-approach">
      <p className="tr-eyebrow mono" id="tr-approach">
        {approach.label}
      </p>
      <p className="tr-approach__statement" ref={text} style={{ '--n': words.length } as CSSProperties}>
        {words.map((word, i) => (
          <span key={i} style={{ '--i': i } as CSSProperties}>
            {word}{' '}
          </span>
        ))}
      </p>

      <div className="tr-approach__grid">
        <figure className="tr-approach__photo tr-approach__photo--tall" data-reveal>
          <img src={`${approach.photo.src}-760.jpg`} srcSet={srcSet(approach.photo.src)} sizes="(max-width: 960px) 90vw, 40vw" width={760} height={575} alt={approach.photo.alt} loading="lazy" />
        </figure>
        <div className="tr-approach__side">
          <p className="tr-approach__detail" data-reveal>
            <Emphasis text={approach.detail} as="em" />
          </p>
          <ul className="tr-chips tr-chips--adapt" data-reveal>
            {approach.adapted.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <figure className="tr-approach__photo tr-approach__photo--wide" data-reveal>
            <img src={`${approach.station.src}-760.jpg`} srcSet={srcSet(approach.station.src)} sizes="(max-width: 960px) 90vw, 40vw" width={760} height={570} alt={approach.station.alt} loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  )
}

/* ---------- Who it is for: four big lines beside the photo at the oven ---------- */

function Who() {
  const { who } = training
  return (
    <section className="tr-section tr-who" aria-labelledby="tr-who">
      <figure className="tr-who__photo" data-reveal>
        <img src="/formation/oven-760.jpg" srcSet={srcSet('/formation/oven')} sizes="(max-width: 960px) 100vw, 42vw" width={760} height={570} alt={who.photoAlt} loading="lazy" />
      </figure>
      <div className="tr-who__body">
        <p className="tr-eyebrow mono">{who.label}</p>
        <h2 className="tr-heading" id="tr-who">
          {who.heading}
        </h2>
        <ol className="tr-who__list">
          {who.items.map((line, i) => (
            <li key={line} data-reveal style={{ '--d': `${i * 70}ms` } as CSSProperties}>
              <span className="tr-who__index mono">{String(i + 1).padStart(2, '0')}</span>
              {line}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------- The three formulas: the recommended one in cream, the others in the dark ---------- */

function Formulas({ onProgramme }: { onProgramme: (id: string) => void }) {
  const { formulas } = training
  return (
    <section className="tr-section tr-formulas" id="formulas" aria-labelledby="tr-formulas">
      <div className="tr-section__head">
        <p className="tr-eyebrow mono">{formulas.label}</p>
        <h2 className="tr-heading" id="tr-formulas">
          {formulas.heading}
        </h2>
      </div>
      <ul className="tr-formulas__list">
        {formulas.items.map((item, i) => (
          <li
            key={item.id}
            className={`tr-formula${item.recommended ? ' tr-formula--recommended' : ''}`}
            data-reveal
            style={{ '--d': `${i * 90}ms` } as CSSProperties}
          >
            <div className="tr-formula__top">
              <span className="tr-formula__duration">{item.duration}</span>
              {item.recommended && <span className="tr-formula__tag mono">{formulas.recommended}</span>}
            </div>
            <h3 className="tr-formula__name">{item.name}</h3>
            <p className="tr-formula__text">{item.text}</p>
            <p className="tr-formula__price">{item.price}</p>
            <ul className="tr-formula__highlights">
              {item.highlights.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <button type="button" className="tr-formula__more" onClick={() => onProgramme(item.id)}>
              {formulas.programme} <span aria-hidden="true">↓</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="tr-note">{formulas.note}</p>
    </section>
  )
}

/* ---------- The programmes in detail: one tab per formula ---------- */

function Programme({ tab, setTab }: { tab: string; setTab: (id: string) => void }) {
  const { programme } = training
  const { terms } = programme
  const current = programme.items.find((p) => p.id === tab) ?? programme.items[0]
  const days = current.blocks.length <= 4 && current.blocks.some((b) => b.items.length > 1)

  const onKey = (event: KeyboardEvent, index: number) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    const next = programme.items[(index + step + programme.items.length) % programme.items.length]
    setTab(next.id)
    document.getElementById(`tr-tab-${next.id}`)?.focus()
  }

  return (
    <section className="tr-section tr-programme" id="programme" aria-labelledby="tr-programme">
      <div className="tr-section__head">
        <p className="tr-eyebrow mono">{programme.label}</p>
        <h2 className="tr-heading" id="tr-programme">
          {programme.heading}
        </h2>
      </div>

      <div className="tr-tabs" role="tablist" aria-label={programme.label}>
        {programme.items.map((item, i) => (
          <button
            key={item.id}
            id={`tr-tab-${item.id}`}
            type="button"
            role="tab"
            className="tr-tabs__tab"
            aria-selected={item.id === current.id}
            aria-controls="tr-panel"
            tabIndex={item.id === current.id ? 0 : -1}
            onClick={() => setTab(item.id)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <TabLabel text={item.tab} />
            <span className="tr-tabs__name">{item.name}</span>
          </button>
        ))}
      </div>

      <div className="tr-panel" id="tr-panel" role="tabpanel" aria-labelledby={`tr-tab-${current.id}`} key={current.id}>
        <aside className="tr-panel__aside">
          <h3 className="tr-panel__name">{current.name}</h3>
          <dl className="tr-panel__meta">
            <div>
              <dt className="mono">{terms.duration}</dt>
              <dd>{current.duration}</dd>
            </div>
            <div>
              <dt className="mono">{terms.people}</dt>
              <dd>{current.people}</dd>
            </div>
            <div>
              <dt className="mono">{terms.prereq}</dt>
              <dd>{current.prereq}</dd>
            </div>
            <div>
              <dt className="mono">{terms.price}</dt>
              <dd className="tr-panel__price">{current.price}</dd>
            </div>
          </dl>
          <p className="tr-panel__label mono">{terms.goal}</p>
          <p className="tr-panel__goal">{current.goal}</p>
          {current.before && (
            <>
              <p className="tr-panel__label mono">{terms.before}</p>
              <p className="tr-panel__before">{current.before}</p>
            </>
          )}
        </aside>

        <div className="tr-panel__main">
          <ol className={`tr-blocks${days ? ' tr-blocks--days' : ''}`}>
            {current.blocks.map((block, i) => (
              <li key={block.title} className="tr-block" style={{ '--d': `${i * 60}ms` } as CSSProperties}>
                <span className="tr-block__index mono">{String(i + 1).padStart(2, '0')}</span>
                <h4 className="tr-block__title">{block.title}</h4>
                {block.items.length === 1 ? (
                  <p className="tr-block__text">{block.items[0]}</p>
                ) : (
                  <ul className="tr-block__list">
                    {block.items.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
          <div className="tr-delivered">
            <p className="tr-panel__label mono">{terms.delivered}</p>
            <ul className="tr-chips tr-chips--light">
              {current.delivered.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="tr-options" data-reveal>
        <h3 className="tr-options__heading">{programme.options.heading}</h3>
        <ul className="tr-options__list">
          {programme.options.items.map((option) => (
            <li key={option.name}>
              <span>{option.name}</span>
              <span className="tr-options__dots" aria-hidden="true" />
              <span className="tr-options__price">{option.price}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** How each photo sits in the row: its shape, and the point of the photo to keep in view */
const GALLERY_LAYOUT: Record<string, { shape: 'tall' | 'wide' | 'square' | 'low'; focus?: string }> = {
  '/formation/mortadella': { shape: 'wide', focus: '38% 52%' },
  '/formation/polpo': { shape: 'square' },
  '/formation/peel': { shape: 'low', focus: '40% 40%' },
  '/formation/funghi': { shape: 'tall', focus: '40% 50%' },
  '/formation/fuoco': { shape: 'wide' },
  '/formation/cornicione': { shape: 'square', focus: '30% 50%' },
  '/formation/topping': { shape: 'low' },
  '/formation/polpo-close': { shape: 'tall', focus: '45% 50%' },
  '/formation/zucca': { shape: 'square' },
  '/formation/pomodorini': { shape: 'wide' },
}

/** "5 jours + 2 semaines": the part after the plus can drop to a second line on a phone */
function TabLabel({ text }: { text: string }) {
  const [days, extra] = text.split(/ (?=\+)/)
  return (
    <span className="tr-tabs__days">
      {days}
      {extra && <span className="tr-tabs__extra"> {extra}</span>}
    </span>
  )
}

/* ---------- The photos: on large screens the row first slides sideways with the scroll; once
   it has played through to the end it lets go, and is moved by hand (arrows, trackpad,
   finger), so going back up the page never means scrolling through it again ---------- */

/** The page scrolls this much for each pixel the row slides: a bit less, so the pass stays short */
const GALLERY_RUN = 0.6

function Gallery() {
  const { gallery } = training
  const stage = useRef<HTMLElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)
  const [manual, setManual] = useState(false)
  const [ends, setEnds] = useState({ start: true, end: false })
  const pinned = distance > 0 && !manual
  const run = distance * GALLERY_RUN
  // Where the page must be once the stage has let go: the same view, minus the height it gave up
  const target = useRef(0)

  // How far the row must travel: measured, and again when the screen changes size
  useEffect(() => {
    const row = track.current
    if (!row) return
    const measure = () => {
      const wide = window.matchMedia('(min-width: 961px)').matches && !reducedMotion()
      setDistance(wide ? Math.max(0, row.scrollWidth - window.innerWidth) : 0)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(row)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  useScrollFrame(() => {
    const el = stage.current
    const row = track.current
    if (!el || !row || !pinned) return
    const top = el.getBoundingClientRect().top
    const p = Math.min(1, Math.max(0, -top / run))
    row.style.transform = `translate3d(${-p * distance}px, 0, 0)`
    // At the end of the slide (or already past it, arriving from below): let go
    if (top <= -run) {
      // Taken now: once the page is shorter the browser clamps scrollY, so it can't be read after
      target.current = window.scrollY - run
      setManual(true)
    }
  })

  // Letting go: the stage loses its extra height, so the page moves up by as much at the same
  // moment and nothing on screen jumps; the row stays on its last photos, now scrolled natively
  useLayoutEffect(() => {
    if (!manual) return
    const row = track.current
    const box = scroller.current
    if (!row || !box) return
    row.style.removeProperty('transform')
    box.scrollLeft = box.scrollWidth
    window.scrollTo({ top: target.current, behavior: 'instant' })
  }, [manual])

  const onRowScroll = () => {
    const box = scroller.current
    if (!box) return
    setEnds({ start: box.scrollLeft < 8, end: box.scrollLeft > box.scrollWidth - box.clientWidth - 8 })
  }

  const slide = (direction: 1 | -1) =>
    scroller.current?.scrollBy({ left: direction * window.innerWidth * 0.6, behavior: reducedMotion() ? 'auto' : 'smooth' })

  return (
    <section
      className={`tr-gallery${pinned ? ' is-pinned' : ' is-manual'}`}
      ref={stage}
      aria-labelledby="tr-gallery"
      style={pinned ? { height: `calc(100vh + ${run}px)` } : undefined}
    >
      <div className="tr-gallery__sticky" ref={scroller} onScroll={pinned ? undefined : onRowScroll}>
        <div className="tr-gallery__track" ref={track}>
          <div className="tr-gallery__intro">
            <p className="tr-eyebrow mono">{gallery.label}</p>
            <h2 className="tr-gallery__heading" id="tr-gallery">
              {gallery.heading}
            </h2>
          </div>
          {gallery.items.map((item) => {
            const layout = GALLERY_LAYOUT[item.src] ?? { shape: 'square' }
            return (
              <figure key={item.src} className={`tr-gallery__item tr-gallery__item--${layout.shape}`}>
                <img src={`${item.src}-760.jpg`} srcSet={srcSet(item.src)} sizes="(max-width: 960px) 78vw, 50vw" width={760} height={570} alt={item.alt} loading="lazy" style={layout.focus ? { objectPosition: layout.focus } : undefined} />
                <figcaption>{item.caption}</figcaption>
              </figure>
            )
          })}
        </div>
      </div>
      {!pinned && (
        <div className="tr-gallery__arrows">
          <button type="button" className="tr-gallery__arrow" aria-label={gallery.prev} disabled={ends.start} onClick={() => slide(-1)}>
            <span aria-hidden="true">←</span>
          </button>
          <button type="button" className="tr-gallery__arrow" aria-label={gallery.next} disabled={ends.end} onClick={() => slide(1)}>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
    </section>
  )
}

/* ---------- How it goes: five steps on a line ---------- */

function Steps() {
  const { steps } = training
  return (
    <section className="tr-section tr-steps" aria-labelledby="tr-steps">
      <div className="tr-section__head">
        <p className="tr-eyebrow mono">{steps.label}</p>
        <h2 className="tr-heading" id="tr-steps">
          {steps.heading}
        </h2>
      </div>
      <ol className="tr-steps__list">
        {steps.items.map((step, i) => (
          <li key={step.name} data-reveal style={{ '--d': `${i * 80}ms` } as CSSProperties}>
            <span className="tr-steps__dot mono">{i + 1}</span>
            <h3 className="tr-steps__name">{step.name}</h3>
            <p className="tr-steps__text">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

/* ---------- The questions, as plain open/close rows ---------- */

function Faq() {
  const { faq } = training
  return (
    <section className="tr-section tr-faq" aria-labelledby="tr-faq">
      <div className="tr-faq__head">
        <p className="tr-eyebrow mono">{faq.label}</p>
        <h2 className="tr-heading" id="tr-faq">
          {faq.heading}
        </h2>
      </div>
      <div className="tr-faq__list">
        {faq.items.map((item) => (
          <details key={item.q} className="tr-faq__item">
            <summary>
              {item.q}
              <span className="tr-faq__icon" aria-hidden="true" />
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

/** The way back to the websites, before the contact */
function WebCard() {
  const { web } = training
  return (
    <div className="tr-section tr-webwrap">
      <a className="tr-web" href={siteHref(web.cta.href)} data-reveal>
        <img className="tr-web__photo" src="/hero/plate-risotto.jpg" width={992} height={1000} alt="" loading="lazy" />
        <span className="tr-web__body">
          <span className="tr-eyebrow mono">{web.label}</span>
          <span className="tr-web__heading">{web.heading}</span>
          <span className="tr-web__text">{web.text}</span>
          <span className="tr-web__cta">
            {web.cta.label} <span aria-hidden="true">→</span>
          </span>
        </span>
      </a>
    </div>
  )
}
