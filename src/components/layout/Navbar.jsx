import { useEffect, useState } from 'react'
import { FaArrowRight, FaBars, FaXmark } from 'react-icons/fa6'
import { navLinks } from '../../data/profile'
import './Navbar.css'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const closeMenu = () => setIsOpen(false)

  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="#beranda" className="navbar__brand" onClick={closeMenu}>
          <span className="navbar__logo" aria-hidden="true">
            R
          </span>
          <span className="navbar__title">Rayhan Portofolio</span>
          <span className="navbar__lang">/ id</span>
        </a>

        <nav
          id="menu-utama"
          className={`navbar__menu${isOpen ? ' is-open' : ''}`}
          aria-label="Menu utama"
        >
          <ul className="navbar__links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="#kontak" className="btn btn-primary navbar__cta" onClick={closeMenu}>
          Hubungi Saya <FaArrowRight aria-hidden="true" />
        </a>

        <button
          type="button"
          className="navbar__toggle"
          aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={isOpen}
          aria-controls="menu-utama"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <FaXmark aria-hidden="true" /> : <FaBars aria-hidden="true" />}
        </button>
      </div>
    </header>
  )
}

export default Navbar
