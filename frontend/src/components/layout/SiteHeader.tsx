import { useEffect, useState } from 'react'
import type { MouseEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import type { Locale } from '../../types/content'
import { uiCopy } from '../../data/uiCopy'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useScrollSpy } from '../../hooks/useScrollSpy'

const SECTION_IDS = ['profile', 'capabilities', 'experience', 'projects', 'education', 'contact'] as const

export function SiteHeader({ locale, onLocale }: { locale: Locale; onLocale: (l: Locale) => void }) {
  const copy = uiCopy[locale]
  const location = useLocation()
  const navigate = useNavigate()
  const reduced = useReducedMotion()
  const onHome = location.pathname === '/'
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useScrollSpy(SECTION_IDS, onHome)

  const items = [
    { id: 'profile', label: copy.nav.profile },
    { id: 'capabilities', label: copy.nav.capabilities },
    { id: 'experience', label: copy.nav.experience },
    { id: 'projects', label: copy.nav.projects },
    { id: 'education', label: copy.nav.education },
    { id: 'contact', label: copy.nav.contact },
  ]

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const goTo = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    setMenuOpen(false)
    if (onHome) {
      document.getElementById(id)?.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        block: 'start',
      })
      window.history.replaceState(null, '', `#${id}`)
      return
    }
    navigate(`/#${id}`)
  }

  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <header className="site-header">
      <Link className="brand" to="/" onClick={onHome ? backToTop : undefined}>
        <b>MH</b>
        <span>
          <i />
          DATA / SYSTEMS
        </span>
      </Link>

      <nav className="site-nav" aria-label={locale === 'zh-CN' ? '主导航' : 'Main navigation'}>
        {items.map((item) => (
          <a
            key={item.id}
            href={`/#${item.id}`}
            className={active === item.id ? 'is-active' : ''}
            onClick={goTo(item.id)}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="header-actions">
        <button
          className="locale"
          onClick={() => onLocale(locale === 'zh-CN' ? 'en-US' : 'zh-CN')}
          aria-label={locale === 'zh-CN' ? 'Switch to English' : '切换到中文'}
        >
          {locale === 'zh-CN' ? 'EN' : '中'}
        </button>
        <button
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={locale === 'zh-CN' ? '打开导航菜单' : 'Open navigation menu'}
        >
          <span />
          <span />
        </button>
      </div>

      <nav id="mobile-nav" className={`mobile-nav${menuOpen ? ' is-open' : ''}`} aria-label={locale === 'zh-CN' ? '移动端导航' : 'Mobile navigation'}>
        {items.map((item) => (
          <a
            key={item.id}
            href={`/#${item.id}`}
            className={active === item.id ? 'is-active' : ''}
            onClick={goTo(item.id)}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
