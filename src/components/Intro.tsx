import { intro } from '../config/site'
import { Icon } from './Icon'
import { SmartImage } from './SmartImage'

export function Intro() {
  return (
    <section id="a-propos" className="section intro" aria-labelledby="intro-title">
      <div className="container intro__grid">
        <div className="intro__text">
          <p className="eyebrow reveal">{intro.eyebrow}</p>
          <h2 id="intro-title" className="display reveal" style={{ '--d': '0.08s' } as React.CSSProperties}>
            {intro.title}
          </h2>
          <div className="intro__cols reveal" style={{ '--d': '0.16s' } as React.CSSProperties}>
            <p className="lead">{intro.lead}</p>
            <p>{intro.text}</p>
          </div>
          <ul className="intro__values reveal" style={{ '--d': '0.22s' } as React.CSSProperties}>
            {intro.values.map((v) => (
              <li key={v}>
                <Icon name="check" size={18} />
                {v}
              </li>
            ))}
          </ul>
          <a className="link-arrow reveal" href={intro.link.href} style={{ '--d': '0.28s' } as React.CSSProperties}>
            {intro.link.label}
            <Icon name="arrow" />
          </a>
          <p className="placeholder-note reveal" style={{ '--d': '0.34s' } as React.CSSProperties}>
            {intro.note}
          </p>
        </div>

        <div className="intro__visuals reveal reveal--right">
          <div className="intro__main">
            <SmartImage photo={intro.imageMain} sizes="(min-width: 1000px) 40vw, 90vw" />
          </div>
          <div className="intro__inset">
            <SmartImage photo={intro.imageInset} sizes="(min-width: 1000px) 18vw, 40vw" />
          </div>
          <span className="intro__label" aria-hidden="true">
            {intro.imageLabel}
          </span>
        </div>
      </div>
    </section>
  )
}
