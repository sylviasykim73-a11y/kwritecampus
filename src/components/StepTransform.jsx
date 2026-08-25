import { useState } from 'react'
import { useLanguage } from '../hooks/useLanguage'
import { checkAnswer } from '../utils/checker'
import FeedbackCard from './FeedbackCard'
import WritingInput from './WritingInput'

const MAX_ATTEMPTS_BEFORE_REVEAL = 3

export default function StepTransform({ step, onNext }) {
  const { language, t } = useLanguage()
  const [inputValue, setInputValue] = useState('')
  const [attempts, setAttempts] = useState(0)
  const [status, setStatus] = useState(null)
  const [showHint, setShowHint] = useState(false)

  const solved = status === 'success' || status === 'revealed'

  const handleCheck = () => {
    const isCorrect = checkAnswer({
      userInput: inputValue,
      acceptedAnswers: step.acceptedAnswers,
      mode: step.checkMode,
    })

    if (isCorrect) {
      setStatus('success')
      return
    }

    const nextAttempts = attempts + 1
    setAttempts(nextAttempts)
    setStatus(nextAttempts >= MAX_ATTEMPTS_BEFORE_REVEAL ? 'revealed' : 'retry')
  }

  const retryMessages = t.mission.feedbackRetry
  const retryMessage = retryMessages[Math.min(attempts - 1, retryMessages.length - 1)]

  return (
    <div className="card">
      <div className="step-label">{t.mission.stepTransform}</div>

      <div className="template-line">{step.baseKo}</div>
      {language === 'ko' && (
        <div className="situation-en" style={{ marginTop: -6, marginBottom: 12 }}>
          {step.baseEn}
        </div>
      )}

      <div className="expression-highlight">
        <div className="expression-highlight__label">{t.mission.goalExpression}</div>
        <div className="expression-highlight__note" style={{ fontWeight: 700 }}>
          {language === 'ko' ? step.conditionKo : step.conditionEn}
        </div>
        {language === 'ko' && <div className="expression-highlight__note-en">{step.conditionEn}</div>}
      </div>

      <p style={{ margin: '14px 0 4px', fontWeight: 600 }}>
        {language === 'ko' ? step.promptKo : step.promptEn}
      </p>

      <WritingInput
        id="transform-input"
        value={inputValue}
        onChange={setInputValue}
        placeholder={t.mission.placeholder}
        multiline
      />

      {showHint && !solved && (
        <div className="hint-box">
          <div>{language === 'ko' ? step.hint1Ko : step.hint1En}</div>
          {language === 'ko' && <div className="hint-box__en">{step.hint1En}</div>}
        </div>
      )}

      {status === 'retry' && <FeedbackCard status="retry" message={retryMessage} />}
      {status === 'revealed' && (
        <FeedbackCard
          status="retry"
          message={t.mission.feedbackRetry[t.mission.feedbackRetry.length - 1]}
          subMessage={language === 'ko' ? step.hint2Ko : step.hint2En}
        />
      )}
      {status === 'success' && <FeedbackCard status="success" message={t.mission.feedbackGood[1]} />}

      <div className="btn-row" style={{ marginTop: 16 }}>
        {!solved && (
          <button type="button" className="btn btn-secondary" onClick={() => setShowHint((v) => !v)}>
            {showHint ? t.mission.hideHint : t.mission.showHint}
          </button>
        )}
      </div>

      <div className="step-nav">
        <span />
        {solved ? (
          <button type="button" className="btn btn-primary" onClick={onNext}>
            {t.mission.next}
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleCheck}
            disabled={!inputValue.trim()}
          >
            {t.mission.checkAnswer}
          </button>
        )}
      </div>
    </div>
  )
}
