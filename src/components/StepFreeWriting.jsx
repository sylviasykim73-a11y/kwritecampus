import { useMemo, useState } from 'react'
import { Check, Circle } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'
import { checkFreeWriting } from '../utils/checker'
import WritingInput from './WritingInput'
import Encouragement from './Encouragement'

export default function StepFreeWriting({ step, onComplete }) {
  const { language, t } = useLanguage()
  const [text, setText] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const result = useMemo(
    () =>
      checkFreeWriting({
        text,
        minLength: step.minLength,
        requiredExpressions: step.requiredExpressions,
        suggestedExpressions: step.suggestedExpressions,
      }),
    [text, step]
  )

  const canSubmit = result.passedMinimum && text.trim().length > 0

  const handleSubmit = () => {
    if (!canSubmit) return
    setSubmitted(true)
  }

  const cheerMessage = t.result.cheer[0]

  return (
    <div className="card">
      <div className="step-label">{t.mission.stepFreeWriting}</div>
      <p style={{ marginBottom: 4, fontWeight: 700, fontSize: '1.02rem' }}>
        {language === 'ko' ? step.promptKo : step.promptEn}
      </p>

      <WritingInput
        id="free-writing-input"
        value={text}
        onChange={(v) => {
          setText(v)
          setSubmitted(false)
        }}
        placeholder={language === 'ko' ? step.placeholderKo : step.placeholderEn}
        multiline
        maxLength={400}
      />

      <div className="checklist">
        <div className={`checklist-item ${result.passedMinimum ? 'pass' : 'pending'}`}>
          {result.passedMinimum ? (
            <Check size={16} className="checklist-item__icon" aria-hidden="true" />
          ) : (
            <Circle size={16} className="checklist-item__icon" aria-hidden="true" />
          )}
          <span>{result.passedMinimum ? t.mission.checklistPassLength : t.mission.checklistFailLength}</span>
        </div>
        <div className={`checklist-item ${result.usedRequiredExpression ? 'pass' : 'pending'}`}>
          {result.usedRequiredExpression ? (
            <Check size={16} className="checklist-item__icon" aria-hidden="true" />
          ) : (
            <Circle size={16} className="checklist-item__icon" aria-hidden="true" />
          )}
          <span>
            {result.usedRequiredExpression ? t.mission.checklistPassExpr : t.mission.checklistFailExpr}
          </span>
        </div>
        <div className={`checklist-item ${result.hasSentenceEnding ? 'pass' : 'pending'}`}>
          {result.hasSentenceEnding ? (
            <Check size={16} className="checklist-item__icon" aria-hidden="true" />
          ) : (
            <Circle size={16} className="checklist-item__icon" aria-hidden="true" />
          )}
          <span>{result.hasSentenceEnding ? t.mission.checklistPassEnding : t.mission.checklistFailEnding}</span>
        </div>
        {result.needsSuggestion && text.trim().length > 0 && (
          <div className="checklist-item pending">
            <Circle size={16} className="checklist-item__icon" aria-hidden="true" />
            <span>
              {language === 'ko' ? step.suggestionTextKo : step.suggestionTextEn}
            </span>
          </div>
        )}
      </div>

      {submitted && <Encouragement message={cheerMessage} />}

      <div className="step-nav">
        <span />
        {submitted ? (
          <button type="button" className="btn btn-primary" onClick={() => onComplete(text)}>
            {t.mission.next}
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={handleSubmit} disabled={!canSubmit}>
            {t.mission.submit}
          </button>
        )}
      </div>
    </div>
  )
}
