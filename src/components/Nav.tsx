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

  // Over the ivory "Chi sono" sheet the bar turns light: watch a thin band at the top
  // of the viewport, where the bar sits, and switch while the sheet is under it
  useEffect(() => {
    const bar = ref.current
    const sheet = document.getElementById('about')
    if (!bar || !sheet) return
    const observer = new IntersectionObserver(
      ([entry]) => bar.classList.toggle('nav--light', entry.isIntersecting),
      { rootMargin: '0px 0px -94% 0px' },
    )
    observer.observe(sheet)
    return () => observer.disconnect()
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
