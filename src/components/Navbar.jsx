import { useEffect, useState } from 'react'
import './Navbar.css'

function Navbar({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const nextTheme = theme === 'light' ? 'dark' : 'light'

  function toggleMenu() {
    setMenuOpen((currentMenuState) => !currentMenuState)
  }

  function closeMenu() {
    setMenuOpen(false)
  }

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        closeMenu()
      }
    }

    function handleResize() {
      if (window.innerWidth > 800) {
        closeMenu()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)

    document.body.style.overflow = menuOpen ? 'hidden' : ''

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header className="navbar-header">
      <nav className="navbar" aria-label="Main navigation">
        <a
          className="navbar-logo"
          href="#home"
          onClick={closeMenu}
        >
          Batrissya<span>.</span>
        </a>

        <ul
          className={
            menuOpen
              ? 'navbar-links navbar-links-open'
              : 'navbar-links'
          }
          id="main-navigation-menu"
        >
          <li>
            <a href="#home" onClick={closeMenu}>
              Home
            </a>
          </li>

          <li>
            <a href="#about" onClick={closeMenu}>
              About
            </a>
          </li>

          <li>
            <a href="#skills" onClick={closeMenu}>
              Skills
            </a>
          </li>

          <li>
            <a href="#projects" onClick={closeMenu}>
              Projects
            </a>
          </li>

          <li>
            <a href="#experience" onClick={closeMenu}>
              Experience
            </a>
          </li>

          <li>
            <a href="#contact" onClick={closeMenu}>
              Contact
            </a>
          </li>
        </ul>

        <div className="navbar-actions">
          <button
            className="theme-button"
            type="button"
            aria-label={`Switch to ${nextTheme} mode`}
            title={`Switch to ${nextTheme} mode`}
            onClick={toggleTheme}
          >
            <span aria-hidden="true">
              {theme === 'light' ? '☾' : '☀'}
            </span>
          </button>

          <button
            className={
              menuOpen
                ? 'menu-button menu-button-open'
                : 'menu-button'
            }
            type="button"
            aria-label={
              menuOpen
                ? 'Close navigation menu'
                : 'Open navigation menu'
            }
            aria-expanded={menuOpen}
            aria-controls="main-navigation-menu"
            onClick={toggleMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar