import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import Header from '../components/Header'
import ProgressBar from '../components/ProgressBar'
import StepSituation from '../components/StepSituation'
import StepExample from '../components/StepExample'
import StepGuidedWriting from '../components/StepGuidedWriting'
import StepTransform from '../components/StepTransform'
import StepFreeWriting from '../components/StepFreeWriting'
import { useLanguage } from '../hooks/useLanguage'
import { useProgress } from '../hooks/useProgress'
import { getMissionById } from '../data/missions'

export default function Mission() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { language, t } = useLanguage()
  const { setMissionStepProgress, completeMission } = useProgress()
  const mission = getMissionById(id)
  const [stepIndex, setStepIndex] = useState(-1)

  useEffect(() => {
    if (!mission) {
      navigate('/', { replace: true })
    }
  }, [mission, navigate])

  useEffect(() => {
    setStepIndex(-1)
  }, [id])

  if (!mission) return null

  const totalSteps = mission.steps.length

  const goToStep = (index) => {
    setStepIndex(index)
    if (index >= 0) setMissionStepProgress(mission.id, index + 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleFreeWritingComplete = (text) => {
    completeMission(mission.id, mission.xp, text)
    navigate(`/mission/${mission.id}/result`)
  }

  const renderIntro = () => (
    <div className="card">
      <div className="mission-intro__badges">
        <span className="badge">Mission {String(mission.id).padStart(2, '0')}</span>
        <span className="badge" aria-label={`${t.home.difficulty}: ${mission.difficulty}/3`}>
          {'★'.repeat(mission.difficulty)}
          {'☆'.repeat(3 - mission.difficulty)}
        </span>
        <span className="badge">+{mission.xp} XP</span>
      </div>
      <h1 className="step-title">{language === 'ko' ? mission.titleKo : mission.titleEn}</h1>
      <p style={{ color: 'var(--color-text-muted)', marginTop: -8 }}>
        {language === 'ko' ? mission.titleEn : mission.titleKo}
      </p>

      <h2 style={{ fontSize: '0.85rem', fontWeight: 800, marginTop: 20, color: 'var(--color-text-muted)' }}>
        {t.mission.goalExpression}
      </h2>
      <div className="mission-intro__expressions">
        {mission.targetExpressions.map((expr) => (
          <div key={expr} className="mission-intro__expression">
            {expr}
          </div>
        ))}
      </div>

      <div className="step-nav">
        <span />
        <button type="button" className="btn btn-primary" onClick={() => goToStep(0)}>
          {t.mission.start}
        </button>
      </div>
    </div>
  )

  const renderStep = () => {
    const step = mission.steps[stepIndex]
    const onNext = () => goToStep(stepIndex + 1)

    switch (step.type) {
      case 'situation':
        return <StepSituation step={step} onNext={onNext} />
      case 'example':
        return <StepExample step={step} onNext={onNext} />
      case 'guided-writing':
        return <StepGuidedWriting key={stepIndex} step={step} onNext={onNext} />
      case 'transform':
        return <StepTransform key={stepIndex} step={step} onNext={onNext} />
      case 'free-writing':
        return <StepFreeWriting step={step} onComplete={handleFreeWritingComplete} />
      default:
        return null
    }
  }

  return (
    <div className="app-shell">
      <Header showBack backTo="/" />
      <main className="narrow-container mission-page">
        {stepIndex >= 0 && (
          <div className="step-progress">
            {stepIndex > 0 && (
              <button
                type="button"
                className="step-progress__back"
                onClick={() => goToStep(stepIndex - 1)}
                aria-label={t.mission.prev}
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
            )}
            <span className="step-progress__label">
              {t.mission.step} {stepIndex + 1} {t.mission.of} {totalSteps}
            </span>
            <ProgressBar value={stepIndex + 1} max={totalSteps} size="sm" label="step" />
          </div>
        )}
        {stepIndex === -1 ? renderIntro() : renderStep()}
      </main>
    </div>
  )
}
