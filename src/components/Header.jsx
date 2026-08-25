import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import LanguageToggle from './LanguageToggle'

export default function Header({ showBack = false, backTo = '/' }) {
  const { t } = useLanguage()
  const navigate = useNavigate()

  return (
    <header className="app-header">
      <div className="app-header__inner">
        {showBack ? (
          <button
            type="button"
            className="back-button"
            onClick={() => navigate(backTo)}
            aria-label={t.mission.prev}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
        ) : (
          <div className="app-header__brand">
            <span className="app-header__title">{t.appName}</span>
            <span className="app-header__tagline">{t.tagline}</span>
          </div>
        )}
        <LanguageToggle />
      </div>
    </header>
  )
}
