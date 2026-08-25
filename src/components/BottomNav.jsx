import { NavLink } from 'react-router-dom'
import { Home, BookOpen } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'

export default function BottomNav() {
  const { t } = useLanguage()

  return (
    <nav className="bottom-nav" aria-label={t.nav.home}>
      <NavLink
        to="/"
        end
        className={({ isActive }) => `bottom-nav__item${isActive ? ' is-active' : ''}`}
      >
        <Home size={20} aria-hidden="true" />
        <span>{t.nav.home}</span>
      </NavLink>
      <NavLink to="/#missions" className="bottom-nav__item">
        <BookOpen size={20} aria-hidden="true" />
        <span>{t.nav.missions}</span>
      </NavLink>
    </nav>
  )
}
