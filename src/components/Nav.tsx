import { useEffect, useRef } from 'react'
import { nav } from '../content'
import { page, siteHref } from '../lib/lang'
import { LangDial } from './LangDial'
import './Nav.css'

/** The home page, in French only: where the logo leads */
const home = siteHref('/')

/**
 * The logo, in the bar's two colours: "sombre" on the dark bar, "clair" over the paper
 * "Chi sono" sheet (.nav--light shows one or the other). Wide screens get the full logo,
 * phones only the film-frame mark. Width and height are set, so nothing moves while it loads.
 */
function Logo({ tone }: { tone: 'sombre' | 'clair' }) {
  return (
    <picture className={`nav__logo nav__logo--${tone}`}>
      <source media="(max-width: 619px)" srcSet={`/logo/logo-alessiomura-${tone}.svg`} width={36} height={36} />
      <img
        src={`/logo/logo-header-${tone}.svg`}
        width={168}
        height={48}
        alt={nav.logoAlt}
        // The light one is only fetched once the bar first turns light
        loading={tone === 'clair' ? 'lazy' : undefined}
      />
    </picture>
  )
}

/** Top bar: the logo on the left; the section links (the home's, unless a page passes its own)
 *  and the language dial on the right. */
export function Nav({ links = nav.links, label = nav.label }: { links?: readonly { label: string; href: string }[]; label?: string }) {
  const ref = useRef<HTMLElement>(null)

  // Over the sheets of paper (.sheet) the bar turns light: watch a thin band at the top of
  // the viewport, where the bar sits. The sheets have their own grain too: while one fills the
  // middle of the screen, the page-wide film grain (index.css) fades out
  useEffect(() => {
    const bar = ref.current
    const sheets = document.querySelectorAll('.sheet')
    if (!bar || !sheets.length) return
    const root = document.documentElement
    /** Calls back with whether any sheet is inside the band */
    const watch = (rootMargin: string, change: (over: boolean) => void) => {
      const inside = new Set<Element>()
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) inside.add(entry.target)
            else inside.delete(entry.target)
          }
          change(inside.size > 0)
        },
        { rootMargin },
      )
      sheets.forEach((sheet) => observer.observe(sheet))
      return observer
    }
    const observers = [
      watch('0px 0px -94% 0px', (over) => bar.classList.toggle('nav--light', over)),
      watch('-35% 0px -35% 0px', (over) => root.classList.toggle('paper-in-view', over)),
    ]
    return () => {
      observers.forEach((observer) => observer.disconnect())
      root.classList.remove('paper-in-view')
    }
  }, [])

  // At the very top of the home the bar has no band: the hero photo runs up to the screen's edge,
  // with no dark strip and no sliver of photo under the bar's fade. The band comes back on scroll
  useEffect(() => {
    const bar = ref.current
    if (!bar || !document.querySelector('.kitchen')) return
    const update = () => bar.classList.toggle('nav--clear', window.scrollY < window.innerHeight * 0.05)
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      bar.classList.remove('nav--clear')
    }
  }, [])

  return (
    <nav ref={ref} className="nav" aria-label={label}>
      <a className="nav__brand" href={home}>
        <Logo tone="sombre" />
        <Logo tone="clair" />
      </a>
      <div className="nav__end">
        <ul className="nav__links">
          {links.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
        {/* The home is French only; the training keeps its three languages */}
        {page === 'training' && <LangDial />}
      </div>
    </nav>
  )
}
