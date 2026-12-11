import { useEffect, useRef, useState } from 'react'
import { FaBars, FaWhatsapp, FaXmark } from 'react-icons/fa6'
import { whatsappUrl } from '../../data/contact'
import { navLinks } from '../../data/profile'
import useScrollSpy from '../../hooks/useScrollSpy'
import useTheme from '../../hooks/useTheme'
import ThemeToggle from './ThemeToggle'
import './Navbar.css'

const sectionIds = navLinks.map((link) => link.href.slice(1))

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const progressRef = useRef(null)
  const activeId = useScrollSpy(sectionIds)
  const { theme, toggleTheme } = useTheme()
  const closeMenu = () => setIsOpen(false)

  // Bayangan navbar + garis progres membaca halaman
  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0
      progressRef.current?.style.setProperty('--progress', progress)
      setIsScrolled(window.scrollY > 8)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  return (
    <header className={`navbar${isScrolled || isOpen ? ' is-scrolled' : ''}`}>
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
            {navLinks.map((link) => {
              const isActive = link.href === `#${activeId}`
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={isActive ? 'is-active' : undefined}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="navbar__actions">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-dark btn-sm navbar__cta"
            aria-label="Hubungi saya lewat WhatsApp"
          >
            <FaWhatsapp aria-hidden="true" />
            <span className="navbar__cta-label">Hubungi Saya</span>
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
      </div>
      <span ref={progressRef} className="navbar__progress" aria-hidden="true" />
    </header>
  )
}

export default Navbar
