import { useLanguage } from '../hooks/useLanguage'

export default function ExampleCard({ exampleKo, exampleEn, expressionKo, expressionNoteKo, expressionNoteEn }) {
  const { language, t } = useLanguage()

  return (
    <div className="example-card">
      <div className="example-sentence">{exampleKo}</div>
      {language === 'ko' && <div className="example-translation">{exampleEn}</div>}

      <div className="expression-highlight">
        <div className="expression-highlight__label">{t.mission.coreExpression}</div>
        <div className="expression-highlight__expr">{expressionKo}</div>
        <div className="expression-highlight__note">
          {language === 'ko' ? expressionNoteKo : expressionNoteEn}
        </div>
        {language === 'ko' && <div className="expression-highlight__note-en">{expressionNoteEn}</div>}
      </div>
    </div>
  )
}
