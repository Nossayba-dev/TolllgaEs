import { useState } from 'react'
import type { FormEvent } from 'react'
import { brand, contact } from '../config/site'
import { Icon } from './Icon'

export function Contact() {
  const [sent, setSent] = useState(false)
  const f = contact.form

  // Front-end only: nothing is transmitted anywhere.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSent(true)
    e.currentTarget.reset()
  }

  return (
    <section id={contact.id} className="contact" aria-labelledby="contact-title">
      <img className="contact__mark" src={brand.logoLight} alt="" aria-hidden="true" />
      <div className="container contact__grid">
        <div className="contact__intro">
          <p className="eyebrow eyebrow--light reveal">{contact.eyebrow}</p>
          <h2 id="contact-title" className="display reveal" style={{ '--d': '0.08s' } as React.CSSProperties}>
            {contact.title}
          </h2>
          <p className="contact__text reveal" style={{ '--d': '0.16s' } as React.CSSProperties}>
            {contact.text}
          </p>
          <dl className="contact__details reveal" style={{ '--d': '0.24s' } as React.CSSProperties}>
            {contact.details.map((d) => (
              <div key={d.label}>
                <dt>{d.label}</dt>
                <dd>{d.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <form className="form reveal reveal--right" onSubmit={onSubmit} onChange={() => sent && setSent(false)}>
          <div className="form__row">
            <label htmlFor="c-name">{f.name}</label>
            <input id="c-name" name="name" type="text" autoComplete="name" required />
          </div>
          <div className="form__row">
            <label htmlFor="c-email">{f.email}</label>
            <input id="c-email" name="email" type="email" autoComplete="email" required />
          </div>
          <div className="form__row">
            <label htmlFor="c-topic">{f.topic}</label>
            <select id="c-topic" name="topic" defaultValue="">
              <option value="" disabled>
                Sélectionner…
              </option>
              {f.topicOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
          <div className="form__row">
            <label htmlFor="c-message">{f.message}</label>
            <textarea id="c-message" name="message" rows={4} required />
          </div>
          <button type="submit" className="btn btn--light">
            {f.submit}
            <Icon name="arrow" />
          </button>
          <p className="form__status" role="status" aria-live="polite">
            {sent ? f.demoMessage : ''}
          </p>
        </form>
      </div>
    </section>
  )
}
