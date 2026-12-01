import { hero } from '../config/site'
import { Icon } from './Icon'
import { SmartImage } from './SmartImage'

export function Hero() {
  return (
    <section id="accueil" className="hero" aria-labelledby="hero-title">
      <div className="hero__media">
        <SmartImage photo={hero.image} sizes="100vw" decorative priority />
      </div>
      <div className="hero__overlay" aria-hidden="true" />

      <div className="container hero__content">
        <p className="eyebrow eyebrow--light hero__anim" style={{ '--d': '0.15s' } as React.CSSProperties}>
          {hero.eyebrow}
        </p>
        <h1 id="hero-title" className="hero__title hero__anim" style={{ '--d': '0.3s' } as React.CSSProperties}>
          {hero.titleLead} <span className="hero__accent">{hero.titleAccent}</span>
        </h1>
        <p className="hero__text hero__anim" style={{ '--d': '0.5s' } as React.CSSProperties}>
          {hero.text}
        </p>
        <div className="hero__actions hero__anim" style={{ '--d': '0.7s' } as React.CSSProperties}>
          <a className="btn btn--light" href={hero.primary.href}>
            {hero.primary.label}
            <Icon name="arrow" />
          </a>
          <a className="btn btn--outline-light" href={hero.secondary.href}>
            {hero.secondary.label}
          </a>
        </div>
      </div>

      <div className="hero__bar hero__anim" style={{ '--d': '0.95s' } as React.CSSProperties}>
        <ul className="container hero__pillars">
          {hero.pillars.map((p, i) => (
            <li key={p}>
              <span>0{i + 1}</span>
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
