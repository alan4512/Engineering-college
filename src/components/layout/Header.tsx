import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import { localePath } from '../../i18n/languages'
import { useMessages } from '../../i18n/messages'
import LocalizedLink from '../LocalizedLink'
import LanguageSwitcher from './LanguageSwitcher'
import { navItems } from './navigation'

export default function Header() {
  const { pathname } = useLocation()
  const language = useLanguage()
  const messages = useMessages()
  // The menu is open only for the page where it was opened,
  // so it closes by itself after any route change (including Back/Forward).
  const [openedOnPath, setOpenedOnPath] = useState<string | null>(null)
  const isMenuOpen = openedOnPath === pathname
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isMenuOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenedOnPath(null)
        toggleRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  function closeMenu() {
    setOpenedOnPath(null)
  }

  return (
    <header className="site-header">
      <LocalizedLink className="brand" to="/" aria-label={messages.brandHome} onClick={closeMenu}>
        <span className="brand-mark" aria-hidden="true">
          <span />
        </span>
        <span translate="no">Engineering College</span>
      </LocalizedLink>

      <span className="course-label" lang="en">
        Software Engineering
      </span>

      <LanguageSwitcher onSelect={closeMenu} />

      <button
        ref={toggleRef}
        className="menu-toggle"
        type="button"
        aria-expanded={isMenuOpen}
        aria-controls="site-navigation"
        aria-label={isMenuOpen ? messages.menu.close : messages.menu.open}
        onClick={() => setOpenedOnPath(isMenuOpen ? null : pathname)}
      >
        <span className="menu-toggle-bar" aria-hidden="true" />
        <span className="menu-toggle-bar" aria-hidden="true" />
        <span className="menu-toggle-bar" aria-hidden="true" />
      </button>

      <nav
        id="site-navigation"
        className={isMenuOpen ? 'site-nav is-open' : 'site-nav'}
        aria-label={messages.mainNavigation}
      >
        <ul className="site-nav-list">
          {navItems.map((item) => (
            <li key={item.key}>
              <NavLink to={localePath(language, item.to)} end={item.end} onClick={closeMenu}>
                {messages.nav[item.key]}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
