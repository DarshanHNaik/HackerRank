import { useState } from 'react'
import Icon from './Icon.jsx'

const links = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Journey', '#journey'],
  ['Contact', '#contact'],
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <nav className="nav-shell container" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Darshan H Naik home">
          <span className="brand-mark">&lt;D<span>/</span>&gt;</span>
          <span className="brand-name">darshan<span>.dev</span></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <div id="primary-navigation" className={`nav-content${menuOpen ? ' nav-content-open' : ''}`}>
          <div className="nav-links">
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={closeMenu}>{label}</a>
            ))}
          </div>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Let&apos;s talk <Icon name="arrow" size={15} />
          </a>
        </div>
      </nav>
    </header>
  )
}
