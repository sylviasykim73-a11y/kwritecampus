import { useState } from 'react'
import { useLanguage } from '../hooks/useLanguage'

export default function StepSituation({ step, onNext }) {
  const { language, t } = useLanguage()
  const [selected, setSelected] = useState(null)

  const handleSelect = (index) => {
    setSelected(index)
  }

  return (
    <div className="card">
      <div className="step-label">{t.mission.situation}</div>
      <div className="situation-box">{language === 'ko' ? step.situationKo : step.situationEn}</div>
      {language === 'ko' && <div className="situation-en">{step.situationEn}</div>}

      {step.questionKo && (
        <>
          <h3 className="step-title" style={{ marginTop: 20, marginBottom: 8, fontSize: '1rem' }}>
            {language === 'ko' ? step.questionKo : step.questionEn}
          </h3>
          <div className="choice-list" role="radiogroup" aria-label={step.questionKo}>
            {step.choices.map((choice, index) => {
              const isSelected = selected === index
              const isCorrect = index === step.correctIndex
              let stateClass = ''
              if (selected !== null) {
                if (isSelected && isCorrect) stateClass = ' is-correct'
                else if (isSelected && !isCorrect) stateClass = ' is-incorrect'
              }
              return (
                <button
                  key={choice.ko}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  className={`choice-btn${stateClass}`}
                  onClick={() => handleSelect(index)}
                >
                  <span>{language === 'ko' ? choice.ko : choice.en}</span>
                  <span className="choice-btn__en">{language === 'ko' ? choice.en : choice.ko}</span>
                </button>
              )
            })}
          </div>
        </>
      )}

      <div className="step-nav">
        <span />
        <button
          type="button"
          className="btn btn-primary"
          onClick={onNext}
          disabled={step.questionKo ? selected === null : false}
        >
          {t.mission.next}
        </button>
      </div>
    </div>
  )
}
