import { services, type Service } from '../content'
import { pageLang, trainingHref } from '../lib/lang'
import { useFlip } from '../lib/useFlip'
import { Emphasis } from './Emphasis'
import './sections.css'

/**
 * What a client can hire me for: the packages for restaurants, three cards with a back to
 * turn to (with the launch offer, and a word for the other trades), then a short word for
 * the pizza training that leads to its own page.
 */
export function Services() {
  const { launch, others, training } = services
  return (
    <section id="services" className="section services">
      <p className="section__label mono">{services.label}</p>
      <h2 className="services__heading">
        <Emphasis text={services.heading} className="services__heading-main" />
      </h2>
      <ul className="services__list">
        {services.items.map((item, i) => (
          <ServiceCard key={item.name} item={item} index={i} />
        ))}
      </ul>

      <div className="services__after">
        <p className="services__launch">
          <span className="services__launch-title mono">{launch.title}</span>
          <span>
            <Emphasis text={launch.text} />
          </span>
        </p>
        <p className="services__others">
          {others.text}{' '}
          <a className="service__cta" href={others.cta.href}>
            {others.cta.label} <span aria-hidden="true">→</span>
          </a>
        </p>
      </div>

      <a className="services__training" href={trainingHref(pageLang)}>
        <img
          className="services__training-photo"
          src="/formation/oven-760.jpg"
          srcSet="/formation/oven-760.jpg 760w, /formation/oven-1400.jpg 1400w"
          sizes="(max-width: 960px) 100vw, 420px"
          width={760}
          height={570}
          alt={training.photoAlt}
          loading="lazy"
        />
        <span className="services__training-body">
          <span className="services__training-label mono">{training.label}</span>
          <span className="services__subheading">{training.heading}</span>
          <span className="services__intro">{training.text}</span>
          <span className="service__cta">
            {training.cta.label} <span aria-hidden="true">→</span>
          </span>
        </span>
      </a>
    </section>
  )
}

/** One offer, here and on the training page. Its name is an h3, or an h4 under a heading of that level */
export function ServiceCard({ item, index, level: Name = 'h3' }: { item: Service; index: number; level?: 'h3' | 'h4' }) {
  const { flipped, flip, card, openButton, backStart } = useFlip<HTMLLIElement, HTMLHeadingElement>('service__back')
  const { card: words } = services
  const number = String(index + 1).padStart(2, '0')

  return (
    <li className={`service${flipped ? ' is-flipped' : ''}${item.recommended ? ' service--recommended' : ''}`} ref={card}>
      <div className="service__front" inert={flipped}>
        <span className="service__top">
          <span className="service__index mono">{number}</span>
          {item.recommended && <span className="service__tag mono">{words.recommended}</span>}
        </span>
        <Name className="service__name">{item.name}</Name>
        <p className="service__text">{item.text}</p>
        <p className="service__price mono">{item.price}</p>
        <ul className="service__scope">
          {item.scope.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        {item.note && <p className="service__note">{item.note}</p>}
        <button
          type="button"
          className="service__flip mono"
          ref={openButton}
          aria-expanded={flipped}
          onClick={() => void flip(true)}
        >
          {words.open} <span aria-hidden="true">↻</span>
        </button>
      </div>

      <div className="service__back" inert={!flipped}>
        <Name className="service__back-name" ref={backStart} tabIndex={-1}>
          <span className="service__index mono">{number}</span> {item.name}
        </Name>
        <p className="service__label mono">{words.ideal}</p>
        <p className="service__ideal">{item.ideal}</p>
        <p className="service__label mono">{words.includes}</p>
        <ul className="service__includes">
          {item.includes.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <div className="service__back-foot">
          <button type="button" className="service__flip mono" onClick={() => void flip(false)}>
            <span aria-hidden="true">↺</span> {words.close}
          </button>
          <a className="service__cta" href={words.cta.href}>
            {words.cta.label} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </li>
  )
}
