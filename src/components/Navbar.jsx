import { useEffect, useState } from 'react'
import site from '../data/site'
import { sections } from '../data/derived'
import './Navbar.css'

const Navbar = ({ activeSection }) => {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  return (
    <header className="navbar">
      <nav className="wrap navbar-inner" aria-label="Main">
        <a className="navbar-logo" href="#home" onClick={() => setMenuOpen(false)}>
          <img src="/favicon.svg" alt="" width="40" height="40" />
          {site.name}
        </a>
        <button
          type="button"
          className="navbar-toggle"
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
        <ul id="nav-links" className={`navbar-links ${menuOpen ? 'is-open' : ''}`}>
          {sections.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="navbar-link"
                aria-current={activeSection === id ? 'location' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
