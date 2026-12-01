import { brand, contact, footer, nav, solutions } from '../config/site'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <a href="#accueil" aria-label={`${brand.name} — retour en haut de page`}>
            <img src={brand.logoLight} alt={brand.name} width="170" height="49" />
          </a>
          <p>{footer.blurb}</p>
        </div>

        <nav aria-label="Navigation de pied de page">
          <h2 className="footer__title">{footer.navTitle}</h2>
          <ul>
            {nav.items.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="footer__title">{footer.solutionsTitle}</h2>
          <ul>
            {solutions.items.map((s) => (
              <li key={s.title}>
                <a href="#solutions">{s.title}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="footer__title">{footer.contactTitle}</h2>
          <ul className="footer__placeholder">
            {contact.details.map((d) => (
              <li key={d.label}>
                <span>{d.label}</span>
                {d.value}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>
            © {year} {brand.name}. {brand.demoNotice}
          </p>
          <ul>
            {footer.legal.map((l) => (
              <li key={l}>
                {l} <small>({footer.legalNote})</small>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
