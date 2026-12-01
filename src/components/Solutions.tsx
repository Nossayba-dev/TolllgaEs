import { solutions } from '../config/site'
import { Icon } from './Icon'
import { SmartImage } from './SmartImage'

export function Solutions() {
  return (
    <section id={solutions.id} className="section solutions" aria-labelledby="solutions-title">
      <div className="container">
        <header className="section-head">
          <div>
            <p className="eyebrow reveal">{solutions.eyebrow}</p>
            <h2 id="solutions-title" className="display reveal" style={{ '--d': '0.08s' } as React.CSSProperties}>
              {solutions.title}
            </h2>
          </div>
          <div className="section-head__aside reveal" style={{ '--d': '0.16s' } as React.CSSProperties}>
            <p>{solutions.text}</p>
            <a className="link-arrow" href={solutions.link.href}>
              {solutions.link.label}
              <Icon name="arrow" />
            </a>
          </div>
        </header>

        <ul className="solutions__grid">
          {solutions.items.map((item, i) => (
            <li
              key={item.title}
              className="solution reveal"
              style={{ '--d': `${0.08 * i}s` } as React.CSSProperties}
            >
              <a href="#contact" className="solution__link">
                <div className="solution__media">
                  <SmartImage photo={item.image} sizes="(min-width: 1100px) 24vw, (min-width: 640px) 45vw, 90vw" />
                  <span className="solution__num">0{i + 1}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="link-arrow link-arrow--inline">
                  En savoir plus
                  <Icon name="arrow" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
