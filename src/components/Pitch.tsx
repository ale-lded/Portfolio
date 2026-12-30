import { accueil } from '../content/accueil'
import { trainingHref } from '../lib/lang'
import { Emphasis } from './Emphasis'
import './sections.css'
import './Pitch.css'

/** A photo from public/formation/, in its two sizes */
function Photo({ photo }: { photo: { src: string; width: number; height: number; alt: string } }) {
  return (
    <img
      className="pitch__photo"
      src={`${photo.src}-760.jpg`}
      srcSet={`${photo.src}-760.jpg 760w, ${photo.src}-1400.jpg 1400w`}
      sizes="(max-width: 960px) 100vw, 45vw"
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      loading="lazy"
    />
  )
}

/** What a restaurant owner may recognise: the first sheet, sliding up over the pinned hero */
export function Problem() {
  const { label, heading, cases, conclusion } = accueil.problem
  return (
    <section className="section sheet pitch problem">
      <div>
        <p className="section__label mono">{label}</p>
        <h2 className="pitch__heading">{heading}</h2>
      </div>
      <div className="problem__side">
        <ul className="problem__cases">
          {cases.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p className="problem__conclusion">{conclusion}</p>
      </div>
    </section>
  )
}

/** The website and the photos, sold as one thing */
export function Services() {
  const { label, heading, text, items, pizzaAlt } = accueil.services
  return (
    <section className="section pitch services">
      <div>
        <p className="section__label mono">{label}</p>
        <h2 className="pitch__heading">{heading}</h2>
        <p className="pitch__text">{text}</p>
        <dl className="pitch__items">
          {items.map((item) => (
            <div key={item.name}>
              <dt>{item.name}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
      {/* Cut out along its crust (public/hero/pizza-funghi-*.webp), so it lies on the bare black */}
      <img
        className="services__pizza"
        src="/hero/pizza-funghi-700.webp"
        srcSet="/hero/pizza-funghi-700.webp 700w, /hero/pizza-funghi-1300.webp 1300w"
        sizes="(max-width: 960px) min(100vw, 640px), min(66vw, 1150px)"
        width={700}
        height={700}
        alt={pizzaAlt}
        loading="lazy"
      />
    </section>
  )
}

/** Six years running a restaurant: why that matters to the client */
export function Experience() {
  const { label, heading, text, training, photo } = accueil.experience
  return (
    <section className="section pitch pitch--flip">
      <div>
        <p className="section__label mono">{label}</p>
        <h2 className="pitch__heading">{heading}</h2>
        {text.map((paragraph) => (
          <p key={paragraph} className="pitch__text">
            <Emphasis text={paragraph} />
          </p>
        ))}
        <p className="pitch__aside">
          {training.text}{' '}
          <a href={trainingHref('fr')}>{training.link} →</a>
        </p>
      </div>
      <Photo photo={photo} />
    </section>
  )
}

/** The questions asked before signing: native <details>, so they work with no script */
export function Faq() {
  const { label, heading, items } = accueil.faq
  return (
    <section id="faq" className="section pitch faq">
      <div>
        <p className="section__label mono">{label}</p>
        <h2 className="pitch__heading">{heading}</h2>
      </div>
      <div className="faq__list">
        {items.map((item) => (
          <details key={item.question} className="faq__item">
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
