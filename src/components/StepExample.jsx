import { useLanguage } from '../hooks/useLanguage'
import ExampleCard from './ExampleCard'
import CampusTip from './CampusTip'

export default function StepExample({ step, onNext }) {
  const { t } = useLanguage()

  return (
    <div className="card">
      <div className="step-label">{t.mission.example}</div>
      <ExampleCard
        exampleKo={step.exampleKo}
        exampleEn={step.exampleEn}
        expressionKo={step.expressionKo}
        expressionNoteKo={step.expressionNoteKo}
        expressionNoteEn={step.expressionNoteEn}
      />
      <CampusTip tipKo={step.tipKo} tipEn={step.tipEn} />

      <div className="step-nav">
        <span />
        <button type="button" className="btn btn-primary" onClick={onNext}>
          {t.mission.next}
        </button>
      </div>
    </div>
  )
}
