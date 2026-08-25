import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { translations } from '../i18n'
import { loadData, updateData } from '../utils/storage'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => loadData().language || 'ko')

  const setLanguage = useCallback((lang) => {
    setLanguageState(lang)
    updateData((data) => ({ ...data, language: lang }))
  }, [])

  const t = useMemo(() => translations[language] || translations.ko, [language])

  const value = useMemo(
    () => ({ language, setLanguage, t }),
    [language, setLanguage, t]
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
