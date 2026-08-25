import { useLanguage } from '../hooks/useLanguage'
import { supportedLanguages } from '../i18n'

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="lang-toggle" role="group" aria-label="Language / 언어 선택">
      {supportedLanguages.map((lang) => (
        <button
          key={lang.code}
          type="button"
          className={`lang-toggle__btn${language === lang.code ? ' is-active' : ''}`}
          onClick={() => setLanguage(lang.code)}
          aria-pressed={language === lang.code}
        >
          {lang.label}
        </button>
      ))}
    </div>
  )
}
