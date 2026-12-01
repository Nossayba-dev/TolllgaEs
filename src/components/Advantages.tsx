import { advantages } from '../config/site'
import { Icon } from './Icon'

export function Advantages() {
  return (
    <section id={advantages.id} className="section advantages" aria-labelledby="advantages-title">
      <div className="container">
        <header className="section-head">
          <div>
            <p className="eyebrow reveal">{advantages.eyebrow}</p>
            <h2 id="advantages-title" className="display reveal" style={{ '--d': '0.08s' } as React.CSSProperties}>
              {advantages.title}
            </h2>
          </div>
          <div className="section-head__aside reveal" style={{ '--d': '0.16s' } as React.CSSProperties}>
            <p>{advantages.text}</p>
          </div>
        </header>

        <ol className="advantages__list">
          {advantages.items.map((item, i) => (
            <li key={item.title} className="advantage reveal" style={{ '--d': `${0.1 * i}s` } as React.CSSProperties}>
              <span className="advantage__num" aria-hidden="true">
                0{i + 1}
              </span>
              <span className="advantage__icon">
                <Icon name={item.icon} size={28} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
