import { showcase } from '../config/site'
import { Icon } from './Icon'
import { SmartImage } from './SmartImage'

export function Showcase() {
  return (
    <section id={showcase.id} className="showcase" aria-labelledby="showcase-title">
      <div className="showcase__media">
        <SmartImage photo={showcase.image} sizes="100vw" />
      </div>
      <div className="showcase__shade" aria-hidden="true" />

      <div className="container showcase__inner">
        <article className="showcase__card reveal">
          <p className="eyebrow">{showcase.label}</p>
          <h2 id="showcase-title" className="display display--md">
            {showcase.title}
          </h2>
          <p className="showcase__text">{showcase.text}</p>
          <dl className="showcase__facets">
            {showcase.facets.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
          <a className="btn btn--dark" href={showcase.link.href}>
            {showcase.link.label}
            <Icon name="arrow" />
          </a>
        </article>
      </div>
    </section>
  )
}
