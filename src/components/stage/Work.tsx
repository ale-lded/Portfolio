import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { work } from '../../content'
import { pageLang } from '../../lib/lang'

/**
 * Two tabs: my own projects first, then the sites for businesses (two examples for now,
 * until real clients take their place). Each tab is a row of cards in up to three columns,
 * that slides sideways with arrows once there are more than fit. The code writes the first
 * project's card at the start of the stage (Stage.tsx, scene/code.ts).
 */
const PROJECTS = ['kadolu', 'folio'] as const
const EXAMPLES = ['bistro', 'carpenter'] as const
type Project = (typeof PROJECTS)[number]
type Example = (typeof EXAMPLES)[number]
const TABS = [
  { id: 'own', count: PROJECTS.length },
  { id: 'clients', count: EXAMPLES.length },
] as const

/** The stage brings the work back to the projects tab, before the code writes it again */
export type WorkHandle = { reset(): void }

/** Phones and tablets: the stage holds just the build (Stage.css has the same width) */
export const SWIPE = '(max-width: 960px)'

const EXAMPLE_COPY = { bistro: work.demo, carpenter: work.carpenter }

export const Work = forwardRef<WorkHandle>(function Work(_, ref) {
  const [tab, setTab] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  useImperativeHandle(
    ref,
    () => ({
      reset() {
        setTab(0)
        root.current?.querySelectorAll('.cards__track').forEach((el) => el.scrollTo({ left: 0 }))
      },
    }),
    [],
  )

  // Arrow keys move between the two tabs, as in any row of tabs
  const onTabKey = (e: KeyboardEvent, t: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next = (t + 1) % TABS.length
    setTab(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="work" ref={root}>
      <div className="work__head mono">
        <span>{work.heading}</span>
        <span>({String(PROJECTS.length + EXAMPLES.length).padStart(2, '0')})</span>
      </div>

      <div className="work__tabs" role="tablist" aria-label={work.tabsLabel}>
        {TABS.map((t, ti) => (
          <button
            key={t.id}
            ref={(el) => {
              tabs.current[ti] = el
            }}
            type="button"
            role="tab"
            id={`work-tab-${t.id}`}
            aria-controls={`work-panel-${t.id}`}
            aria-selected={tab === ti}
            tabIndex={tab === ti ? 0 : -1}
            className={`work__tab${tab === ti ? ' is-on' : ''}`}
            onClick={() => setTab(ti)}
            onKeyDown={(e) => onTabKey(e, ti)}
          >
            {work.groups[t.id]}
            <span className="work__tab-count mono">{String(t.count).padStart(2, '0')}</span>
          </button>
        ))}
      </div>

      {/* My projects: free and ready to use, one card each */}
      <div className="work__panel projects" id="work-panel-own" role="tabpanel" aria-labelledby="work-tab-own" hidden={tab !== 0}>
        <CardRow copy={work.projects} count={PROJECTS.length}>
          {PROJECTS.map((pick, i) => (
            <ProjectCard key={pick} pick={pick} built={i === 0} />
          ))}
        </CardRow>
      </div>

      {/* Sites for businesses: the examples, one card each, the slot still open */}
      <div className="work__panel" id="work-panel-clients" role="tabpanel" aria-labelledby="work-tab-clients" hidden={tab !== 1}>
        <CardRow copy={work.examples} count={EXAMPLES.length}>
          {EXAMPLES.map((pick) => (
            <ExampleCard key={pick} pick={pick} />
          ))}
        </CardRow>
      </div>
    </div>
  )
})

/**
 * A line about the cards, then the cards in a row: as many columns as cards, three at most
 * (Stage.css); past that the row slides, and the arrows show, only when it can
 */
function CardRow({ copy, count, children }: { copy: { intro: string; prev: string; next: string }; count: number; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ prev: false, next: false })

  const measure = useCallback(() => {
    const el = track.current
    if (!el) return
    const prev = el.scrollLeft > 4
    const next = el.scrollLeft + el.clientWidth < el.scrollWidth - 4
    setEdges((e) => (e.prev === prev && e.next === next ? e : { prev, next }))
  }, [])

  useEffect(() => {
    const el = track.current
    if (!el) return
    measure()
    const resize = new ResizeObserver(measure)
    resize.observe(el)
    el.addEventListener('scroll', measure, { passive: true })
    return () => {
      resize.disconnect()
      el.removeEventListener('scroll', measure)
    }
  }, [measure])

  /** One card on, or back: the width of a card and the gap after it */
  const slide = (dir: 1 | -1) => {
    const el = track.current
    const card = el?.firstElementChild as HTMLElement | null
    if (!el || !card) return
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: 'smooth' })
  }

  return (
    <>
      <div className="cards__head">
        <p className="cards__intro">{copy.intro}</p>
        {(edges.prev || edges.next) && (
          <div className="cards__arrows">
            <button type="button" aria-label={copy.prev} disabled={!edges.prev} onClick={() => slide(-1)}>
              <span aria-hidden="true">←</span>
            </button>
            <button type="button" aria-label={copy.next} disabled={!edges.next} onClick={() => slide(1)}>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        )}
      </div>
      <div className="cards__track" ref={track} style={{ '--cards': count } as CSSProperties}>
        {children}
      </div>
    </>
  )
}

const PREVIEWS: Record<Project, () => ReactNode> = { kadolu: () => <KadoluPage />, folio: () => <FolioPage /> }
const EXAMPLE_PAGES: Record<Example, () => ReactNode> = { bistro: () => <DemoPage />, carpenter: () => <CarpenterPage /> }

/**
 * A project's card: a live preview of its home page, its name, two lines about it and the
 * link to it. On the card the code writes (built), data-line="i" is where line i of the
 * code lands (with data-box, its outline draws itself too), data-draw what comes up after,
 * and data-frame the card itself, which fills in as the page does. The other cards come up
 * whole, after the code.
 */
function ProjectCard({ pick, built }: { pick: Project; built: boolean }) {
  const p = work[pick]
  const line = (i: number) => (built ? { 'data-line': String(i) } : {})
  const box = built ? { 'data-box': '' } : {}
  const draw = built ? { 'data-draw': '' } : {}
  return (
    <article className={`project project--${pick}`} {...(built ? { 'data-frame': '' } : { 'data-draw': '' })}>
      {/* A picture of the app, for the eyes only: the link under it opens the app */}
      <div className="project__preview" aria-hidden="true" {...line(0)} {...box}>
        <div className="project__bar" {...draw}>
          <i />
          <i />
          <i />
          <span className="project__url mono">{p.url}</span>
          <span className="project__free mono">{work.projects.free}</span>
        </div>
        <Scaled {...draw}>{PREVIEWS[pick]()}</Scaled>
      </div>
      <div className="project__body">
        <p className="project__name">
          <span {...line(1)}>{p.tab}</span>
          <span className="project__kind mono" {...draw}>
            {p.kind}
          </span>
        </p>
        <p className="project__desc">
          <span {...line(2)}>{p.lines[0]}</span>
          <br />
          <span {...line(3)}>{p.lines[1]}</span>
        </p>
        <a className="project__link" href={p.href} target="_blank" rel="noreferrer" {...line(4)} {...box}>
          {p.cta}
        </a>
      </div>
    </article>
  )
}

/** An example site's card: the same shape, its slot still open, and the way to book it */
function ExampleCard({ pick }: { pick: Example }) {
  const e = EXAMPLE_COPY[pick]
  return (
    <article className={`project project--${pick}`}>
      <div className="project__preview" aria-hidden="true">
        <div className="project__bar">
          <i />
          <i />
          <i />
          <span className="project__url mono">{e.url}</span>
          <span className="project__free project__free--slot mono">{e.status}</span>
        </div>
        <Scaled>{EXAMPLE_PAGES[pick]()}</Scaled>
      </div>
      <div className="project__body">
        <p className="project__name">
          <span>{e.tab}</span>
          <span className="project__kind mono">{e.kind}</span>
        </p>
        <p className="project__desc project__desc--long">{e.description}</p>
        <a className="project__link project__link--ask" href={work.demo.cta.href}>
          {work.demo.cta.label}
        </a>
      </div>
    </article>
  )
}

/**
 * How wide a preview's page is laid out before it is scaled down: a computer's window, or on
 * phones and tablets (where the pages take their phone layout, Stage.css) a phone's screen
 */
const virtualWidth = () => (window.matchMedia(SWIPE).matches ? 420 : 1100)

/** A page shown small: laid out virtualWidth() wide, as tall as the preview allows, and scaled */
function Scaled({ children, ...rest }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = box.current
    if (!el) return
    const fit = () => {
      const w = el.clientWidth
      if (!w) return
      const vw = virtualWidth()
      const k = w / vw
      el.style.setProperty('--vw', `${vw}px`)
      el.style.setProperty('--k', k.toFixed(4))
      el.style.setProperty('--vh', `${(el.clientHeight / k).toFixed(1)}px`)
    }
    fit()
    const resize = new ResizeObserver(fit)
    resize.observe(el)
    return () => resize.disconnect()
  }, [])
  return (
    <div className="scaled" ref={box} {...rest}>
      <div className="scaled__page" inert>
        {children}
      </div>
    </div>
  )
}

/** An example site for a local business: a made-up bistro, with room for the client's photos */
function DemoPage() {
  const { page } = work.demo
  return (
    <div className="demo">
      <div className="demo__nav">
        <span className="demo__brand">
          {page.brand}
        </span>
        <span className="demo__links">
          {page.links.map((link) => (
            <span key={link}>{link}</span>
          ))}
        </span>
        <span className="demo__label mono">
          {page.label}
        </span>
      </div>
      <div className="demo__hero">
        <div className="demo__copy">
          <p className="demo__kicker mono">
            {page.kicker}
          </p>
          <p className="demo__title">
            <span>{page.title[0]}</span>
            <br />
            <span>{page.title[1]}</span>
          </p>
          <p className="demo__lead">
            <span>{page.lead[0]}</span>
            <br />
            <span>{page.lead[1]}</span>
          </p>
          <div className="demo__buttons" aria-hidden="true">
            <span className="demo__button demo__button--primary">
              {page.book}
            </span>
            <span className="demo__button">
              {page.menu}
            </span>
          </div>
        </div>
        <div className="demo__photo">
          <img src="/examples/bistro.jpg" width={1000} height={666} alt={page.alt} decoding="async" />
        </div>
      </div>
      <ul className="demo__info">
        {page.info.map((item) => (
          <li key={item.label}>
            <span className="mono">{item.label}</span> {item.value}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** A second example site, for a craftsman: a made-up carpenter, the work in photos */
function CarpenterPage() {
  const { page } = work.carpenter
  const [main, ...thumbs] = page.photos
  return (
    <div className="carp">
      <div className="carp__nav">
        <span className="carp__brand">{page.brand}</span>
        <span className="carp__links">
          {page.links.map((link) => (
            <span key={link}>{link}</span>
          ))}
        </span>
        <span className="carp__label mono">{page.label}</span>
      </div>
      <div className="carp__hero">
        <figure className="carp__main">
          <img src={main.src} width={1000} height={671} alt={main.alt} loading="lazy" decoding="async" />
          <figcaption className="mono">{main.caption}</figcaption>
        </figure>
        <div className="carp__copy">
          <p className="carp__kicker mono">{page.kicker}</p>
          <p className="carp__title">
            {page.title[0]}
            <br />
            {page.title[1]}
          </p>
          <p className="carp__lead">{page.lead}</p>
          <div className="carp__buttons" aria-hidden="true">
            <span className="carp__button carp__button--primary">{page.quote}</span>
            <span className="carp__button">{page.works}</span>
          </div>
          <div className="carp__thumbs">
            {thumbs.map((photo) => (
              <figure key={photo.src}>
                <img src={photo.src} width={560} height={560} alt={photo.alt} loading="lazy" decoding="async" />
                <figcaption className="mono">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/** Kadolu's gift box, the "o" of its name: drawn the way the app draws it (Logo.tsx there) */
function GiftBox() {
  return (
    <svg className="kadolu__box" viewBox="0 0 50 54" aria-hidden="true">
      <rect x="3" y="14" width="44" height="38" rx="11" fill="#b0502a" />
      <rect x="21" y="14" width="8" height="38" fill="#f7e4d9" />
      <rect x="3" y="29" width="44" height="8" fill="#f7e4d9" />
      <path d="M25 14C17 2 7 4 10 11c2 4 10 4 15 3Zm0 0c8-12 18-10 15-3-2 4-10 4-15 3Z" fill="#8c3c1c" />
    </svg>
  )
}

/** Kadolu's home page, rebuilt in its own warm colours (the preview on its card) */
function KadoluPage() {
  const { href, page } = work.kadolu
  return (
    // The app speaks Italian and French: the English page shows it in French
    <div className="kadolu" lang={pageLang === 'it' ? 'it' : 'fr'}>
      <p className="kadolu__logo" role="img" aria-label="Kadolu">
        kad
        <GiftBox />
        lu
      </p>
      <p className="kadolu__title">
        <span>{page.title[0]}</span>
        <br />
        <span>{page.title[1]}</span>
      </p>
      <p className="kadolu__text">
        <span>{page.lead[0]}</span> <span>{page.lead[1]}</span>
        <br />
        <span>{page.more}</span>
      </p>
      {/* Kadolu's own button: it opens the app */}
      <a className="kadolu__button" href={href} target="_blank" rel="noreferrer">
        {page.cta}
      </a>
      <p className="kadolu__free">
        {page.free}
      </p>
      <ol className="kadolu__steps">
        {page.steps.map((step) => (
          <li key={step.title}>
            <span className="kadolu__emoji" aria-hidden="true">
              {step.emoji}
            </span>
            <span className="kadolu__step">{step.title}</span>
            <span className="kadolu__step-text">{step.text}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** Folio's home page, rebuilt in its own light colours */
function FolioPage() {
  const { href, page, cta } = work.folio
  return (
    <div className="folio">
      <div className="folio__nav">
        <span className="folio__logo" aria-hidden="true" />
        <span className="folio__brand">Folio</span>
      </div>
      <div className="folio__hero">
        <div className="folio__copy">
          <p className="folio__badge">{page.badge}</p>
          <p className="folio__title">
            {page.title[0]}
            <br />
            {page.title[1]}
          </p>
          <p className="folio__lead">
            {page.lead[0]}
            <br />
            {page.lead[1]}
          </p>
          <p className="folio__drop">{page.drop}</p>
          {/* Folio's own button, in its own colours: it opens Folio, free to use */}
          <a className="folio__button" href={href} target="_blank" rel="noreferrer">
            {cta} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="folio__shot">
          <img src="/projects/folio-shelf.jpg" width={980} height={670} alt={page.alt} loading="lazy" decoding="async" />
        </div>
      </div>
    </div>
  )
}
