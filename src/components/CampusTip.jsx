import { useLanguage } from '../hooks/useLanguage'

export default function CampusTip({ tipKo, tipEn }) {
  const { language, t } = useLanguage()

  return (
    <div className="campus-tip">
      <div className="campus-tip__label">💡 {t.mission.campusTip}</div>
      <div className="campus-tip__body">{language === 'ko' ? tipKo : tipEn}</div>
      {language === 'ko' && <div className="campus-tip__body-en">{tipEn}</div>}
    </div>
  )
}
