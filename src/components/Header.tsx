import { useEffect, useRef, useState } from 'react'
import { brand, nav } from '../config/site'
import { Icon } from './Icon'

interface Props {
  activeId: string
}

export function Header({ activeId }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  // Solid background once the page has scrolled past the top.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Mobile menu: lock scroll, close on Escape, close when switching to desktop.
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const mq = window.matchMedia('(min-width: 1100px)')
    const onMq = () => mq.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
    }
  }, [open])

  const solid = scrolled && !open
  const close = () => setOpen(false)

  return (
    <header className={`header ${solid ? 'header--solid' : 'header--clear'} ${open ? 'is-open' : ''}`}>
      <div className="header__inner container">
        <a className="header__logo" href="#accueil" onClick={close} aria-label={`${brand.name} — retour à l’accueil`}>
          <img src={solid ? brand.logo : brand.logoLight} alt={brand.name} width="152" height="44" />
        </a>

        <nav className="header__nav" aria-label="Navigation principale">
          <ul>
            {nav.items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={activeId === item.href.slice(1) ? 'true' : undefined}
                  className="header__link"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a className="btn btn--wheat header__cta" href={nav.cta.href}>
          {nav.cta.label}
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} size={26} />
        </button>
      </div>

      <div id="mobile-menu" className="mobile-menu" inert={!open}>
        <nav aria-label="Navigation mobile">
          <ul>
            {nav.items.map((item, i) => (
              <li key={item.href} style={{ '--i': i } as React.CSSProperties}>
                <a href={item.href} onClick={close}>
                  <span className="mobile-menu__num">0{i + 1}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn--wheat mobile-menu__cta" href={nav.cta.href} onClick={close}>
            {nav.cta.label}
            <Icon name="arrow" />
          </a>
        </nav>
      </div>
    </header>
  )
}
