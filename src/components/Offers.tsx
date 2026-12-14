import { useEffect } from 'react'
import { offre } from '../content/offre'
import { whatsappFor } from '../lib/whatsapp'
import { Emphasis } from './Emphasis'
import './sections.css'

/** The two formulas for restaurants, side by side on the sheet of paper. The sheet keeps the
 *  id the bar watches to turn light over it (Nav.tsx); #services is where links lead. */
export function Offers() {
  // The sheet has its own paper grain: while it fills the middle of the screen, the
  // page-wide film grain (index.css) fades out so the two don't pile up into sandpaper
  useEffect(() => {
    const sheet = document.getElementById('about')
    if (!sheet) return
    const root = document.documentElement
    const observer = new IntersectionObserver(
      ([entry]) => root.classList.toggle('paper-in-view', entry.isIntersecting),
      { rootMargin: '-35% 0px -35% 0px' },
    )
    observer.observe(sheet)
    return () => {
      observer.disconnect()
      root.classList.remove('paper-in-view')
    }
  }, [])

  return (
    <section id="about" className="section about">
      <span id="services" className="about__anchor" />
      <p className="section__label mono">{offre.label}</p>
      <h2 className="about__heading">{offre.heading}</h2>
      <p className="about__intro">{offre.intro}</p>
      <p className="about__launch">
        <span className="about__launch-title mono">{offre.launch.title}</span>
        <span>
          <Emphasis text={offre.launch.text} />
        </span>
      </p>

      <div className="packs">
        {offre.packs.map((pack) => (
          <article key={pack.name} className="pack">
            <h3 className="pack__name">
              {pack.name}
              {pack.tag && <span className="pack__tag mono">{pack.tag}</span>}
            </h3>
            <p className="pack__price">
              {pack.launchPrice}{' '}
              <span className="pack__full">
                {offre.instead} {pack.price}
              </span>
            </p>
            <p className="pack__text">{pack.text}</p>
            <p className="pack__lead">{pack.lead}</p>
            <ul className="pack__list">
              {pack.includes.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <p className="pack__note">{pack.note}</p>
            <a className="pack__cta" href={whatsappFor(pack.message)} target="_blank" rel="noreferrer">
              {pack.cta} <span aria-hidden="true">→</span>
            </a>
          </article>
        ))}
      </div>

      <dl className="terms">
        {offre.terms.map((term) => (
          <div key={term.title}>
            <dt>{term.title}</dt>
            <dd>{term.text}</dd>
          </div>
        ))}
      </dl>
      <p className="about__tax">{offre.tax}</p>
    </section>
  )
}
