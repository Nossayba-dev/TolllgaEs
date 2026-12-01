import { useState } from 'react'
import { sectors } from '../config/site'
import { Icon } from './Icon'
import { SmartImage } from './SmartImage'

export function Sectors() {
  const [active, setActive] = useState(0)

  return (
    <section id={sectors.id} className="section sectors" aria-labelledby="sectors-title">
      <div className="container">
        <header className="section-head section-head--light">
          <div>
            <p className="eyebrow eyebrow--light reveal">{sectors.eyebrow}</p>
            <h2 id="sectors-title" className="display reveal" style={{ '--d': '0.08s' } as React.CSSProperties}>
              {sectors.title}
            </h2>
          </div>
          <div className="section-head__aside reveal" style={{ '--d': '0.16s' } as React.CSSProperties}>
            <p>{sectors.text}</p>
          </div>
        </header>

        <ul className="sectors__panels reveal" style={{ '--d': '0.1s' } as React.CSSProperties}>
          {sectors.items.map((item, i) => (
            <li key={item.title} className={`panel ${active === i ? 'is-active' : ''}`}>
              <a
                href="#contact"
                className="panel__link"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <SmartImage photo={item.image} sizes="(min-width: 860px) 50vw, 100vw" />
                <span className="panel__shade" aria-hidden="true" />
                <span className="panel__label" aria-hidden="true">
                  <b>0{i + 1}</b>
                  {item.title}
                </span>
                <span className="panel__content">
                  <span className="panel__num">0{i + 1}</span>
                  <span className="panel__title">{item.title}</span>
                  <span className="panel__text">{item.text}</span>
                  <span className="panel__more">
                    Parlons-en
                    <Icon name="arrow" />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
