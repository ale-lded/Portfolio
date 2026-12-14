import { useRef, useState } from 'react'
import { offre } from '../content/offre'
import { whatsappFor } from '../lib/whatsapp'
import { Emphasis } from './Emphasis'
import './sections.css'

/** The two formulas for restaurants, side by side on the sheet of paper. #services is
 *  where links lead. */
export function Offers() {
  // Phones and tablets: the two are cards to swipe (sections.css), with a button each above
  const packs = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(0)

  /** The card in view: the last one once the row is past half its travel */
  const follow = () => {
    const row = packs.current!
    const travel = row.scrollWidth - row.clientWidth
    if (travel > 0) setShown(Math.round((row.scrollLeft / travel) * (offre.packs.length - 1)))
  }

  const show = (i: number) => {
    const row = packs.current!
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const left = ((row.scrollWidth - row.clientWidth) * i) / (offre.packs.length - 1)
    row.scrollTo({ left, behavior: still ? 'instant' : 'smooth' })
  }

  return (
    <>
      {/* Outside the sheet, whose arrival moves it: the links land in the same place every time */}
      <span id="services" className="about__anchor" />
      <section id="about" className="section sheet about">
        <p className="section__label mono">{offre.label}</p>
        <h2 className="about__heading">{offre.heading}</h2>
        <p className="about__intro">{offre.intro}</p>

        <div className="packs-tabs" role="group" aria-label={offre.tabsLabel}>
          {offre.packs.map((pack, i) => (
            <button key={pack.name} type="button" aria-pressed={i === shown} onClick={() => show(i)}>
              {pack.name} <span>{pack.price}</span>
            </button>
          ))}
        </div>

        <div className="packs" ref={packs} onScroll={follow}>
          {offre.packs.map((pack) => (
            <article key={pack.name} className={`pack${pack.tag ? ' pack--featured' : ''}`}>
              <h3 className="pack__name">
                {pack.name}
                {pack.tag && <span className="pack__tag mono">{pack.tag}</span>}
              </h3>
              <p className="pack__text">{pack.text}</p>
              <p className="pack__price">{pack.price}</p>
              <p className="pack__launch">
                {pack.launchPrice} {offre.launch.price}
              </p>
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

        <p className="about__launch">
          <span className="about__launch-title mono">{offre.launch.title}</span>
          <span>
            <Emphasis text={offre.launch.text} />
          </span>
        </p>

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
    </>
  )
}
