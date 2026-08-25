import { useMemo, useState } from 'react'
import { useLanguage } from '../hooks/useLanguage'
import { checkAnswer } from '../utils/checker'
import FeedbackCard from './FeedbackCard'
import WritingInput from './WritingInput'

const MAX_ATTEMPTS_BEFORE_REVEAL = 3

export default function StepGuidedWriting({ step, onNext }) {
  const { language, t } = useLanguage()
  const isReorder = step.mode === 'reorder'

  const [inputValue, setInputValue] = useState('')
  const [selectedTokens, setSelectedTokens] = useState([])
  const [attempts, setAttempts] = useState(0)
  const [status, setStatus] = useState(null) // null | 'success' | 'retry' | 'revealed'
  const [showHint, setShowHint] = useState(false)

  const reorderAnswer = useMemo(() => selectedTokens.join(' '), [selectedTokens])
  const currentAnswer = isReorder ? reorderAnswer : inputValue
  const revealed = status === 'revealed'
  const solved = status === 'success' || revealed

  const handleTokenClick = (token, index) => {
    if (solved) return
    setSelectedTokens((prev) => [...prev, token])
  }

  const handleRemoveToken = (indexToRemove) => {
    if (solved) return
    setSelectedTokens((prev) => prev.filter((_, i) => i !== indexToRemove))
  }

  const availableTokenIndexes = useMemo(() => {
    const usedCounts = {}
    selectedTokens.forEach((tok) => {
      usedCounts[tok] = (usedCounts[tok] || 0) + 1
    })
    const used = new Set()
    return (step.tokens || []).map((tok, idx) => {
      const count = usedCounts[tok] || 0
      const alreadyMarked = [...used].filter((u) => u === tok).length
      const isUsed = alreadyMarked < count
      if (isUsed) used.add(tok)
      return !isUsed
    })
  }, [selectedTokens, step.tokens])

  const handleCheck = () => {
    const isCorrect = checkAnswer({
      userInput: currentAnswer,
      acceptedAnswers: step.acceptedAnswers,
      mode: step.checkMode,
    })

    if (isCorrect) {
      setStatus('success')
      return
    }

    const nextAttempts = attempts + 1
    setAttempts(nextAttempts)
    if (nextAttempts >= MAX_ATTEMPTS_BEFORE_REVEAL) {
      setStatus('revealed')
    } else {
      setStatus('retry')
    }
  }

  const handleReset = () => {
    setInputValue('')
    setSelectedTokens([])
  }

  const retryMessages = t.mission.feedbackRetry
  const retryMessage = retryMessages[Math.min(attempts - 1, retryMessages.length - 1)]

  return (
    <div className="card">
      <div className="step-label">{t.mission.stepGuidedWriting}</div>
      <p style={{ marginBottom: 12, fontWeight: 600 }}>
        {language === 'ko' ? step.promptKo : step.promptEn}
      </p>

      {!isReorder && step.templateKo && (
        <div className="template-line">{step.templateKo}</div>
      )}

      {!isReorder ? (
        <WritingInput
          id="guided-writing-input"
          value={inputValue}
          onChange={(v) => {
            setInputValue(v)
          }}
          placeholder={t.mission.placeholder}
        />
      ) : (
        <>
          <div className="answer-slot">
            {selectedTokens.length === 0 && (
              <span className="answer-slot__placeholder">{t.mission.placeholder}</span>
            )}
            {selectedTokens.map((tok, idx) => (
              <button
                key={`${tok}-${idx}`}
                type="button"
                className="answer-slot__chip"
                onClick={() => handleRemoveToken(idx)}
                disabled={solved}
              >
                {tok}
              </button>
            ))}
          </div>
          <div className="token-row">
            {step.tokens.map((tok, idx) => (
              <button
                key={`${tok}-${idx}`}
                type="button"
                className={`token-chip${availableTokenIndexes[idx] ? '' : ' is-used'}`}
                onClick={() => handleTokenClick(tok, idx)}
                disabled={solved || !availableTokenIndexes[idx]}
              >
                {tok}
              </button>
            ))}
          </div>
        </>
      )}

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
      {status === 'success' && (
        <FeedbackCard status="success" message={t.mission.feedbackGood[0]} />
      )}

      <div className="btn-row" style={{ marginTop: 16 }}>
        {!solved && (
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setShowHint((v) => !v)}>
              {showHint ? t.mission.hideHint : t.mission.showHint}
            </button>
            <button type="button" className="btn btn-ghost" onClick={handleReset}>
              {t.mission.tryAgain}
            </button>
          </>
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
            disabled={!currentAnswer.trim()}
          >
            {t.mission.checkAnswer}
          </button>
        )}
      </div>
    </div>
  )
}
