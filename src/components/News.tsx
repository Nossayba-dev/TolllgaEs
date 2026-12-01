import { news } from '../config/site'
import { Icon } from './Icon'
import { SmartImage } from './SmartImage'

export function News() {
  return (
    <section id={news.id} className="section news" aria-labelledby="news-title">
      <div className="container">
        <header className="section-head">
          <div>
            <p className="eyebrow reveal">{news.eyebrow}</p>
            <h2 id="news-title" className="display reveal" style={{ '--d': '0.08s' } as React.CSSProperties}>
              {news.title}
            </h2>
          </div>
          <div className="section-head__aside reveal" style={{ '--d': '0.16s' } as React.CSSProperties}>
            <p>{news.text}</p>
            <a className="link-arrow" href={news.link.href}>
              {news.link.label}
              <Icon name="arrow" />
            </a>
          </div>
        </header>

        <div className="news__grid">
          {news.items.map((item, i) => (
            <article
              key={item.title}
              className={`post reveal ${i === 0 ? 'post--featured' : ''}`}
              style={{ '--d': `${0.09 * i}s` } as React.CSSProperties}
            >
              <a href="#contact" className="post__link">
                <div className="post__media">
                  <SmartImage
                    photo={item.image}
                    sizes={i === 0 ? '(min-width: 900px) 50vw, 90vw' : '(min-width: 900px) 25vw, 90vw'}
                  />
                </div>
                <div className="post__body">
                  <p className="post__meta">
                    <span className="post__tag">{item.tag}</span>
                    <time dateTime={item.date}>{item.dateLabel}</time>
                    <span className="post__demo">{news.demoLabel}</span>
                  </p>
                  <h3>{item.title}</h3>
                  <p className="post__excerpt">{item.excerpt}</p>
                  <span className="link-arrow link-arrow--inline">
                    Lire l’article
                    <Icon name="arrow" />
                  </span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
