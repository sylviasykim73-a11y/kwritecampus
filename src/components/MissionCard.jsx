import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage'

function Stars({ difficulty }) {
  const filled = '★'.repeat(difficulty)
  const empty = '☆'.repeat(3 - difficulty)
  return (
    <span className="mission-card__stars" aria-label={`${difficulty} / 3`}>
      {filled}
      {empty}
    </span>
  )
}

export default function MissionCard({ mission, completed }) {
  const { language, t } = useLanguage()
  const title = language === 'ko' ? mission.titleKo : mission.titleEn
  const subtitle = language === 'ko' ? mission.titleEn : mission.titleKo
  const coreExpression = mission.targetExpressions[0]

  return (
    <Link
      to={`/mission/${mission.id}`}
      className={`mission-card${completed ? ' is-completed' : ''}`}
      id={`mission-${mission.id}`}
    >
      <div className="mission-card__top">
        <span className="mission-card__number">Mission {String(mission.id).padStart(2, '0')}</span>
        {completed && (
          <CheckCircle2 size={20} className="mission-card__check" aria-label={t.home.completed} />
        )}
      </div>
      <div>
        <div className="mission-card__title-ko">{title}</div>
        <div className="mission-card__title-en">{subtitle}</div>
      </div>
      <div className="mission-card__expr">{coreExpression}</div>
      <div className="mission-card__meta">
        <span>
          <Stars difficulty={mission.difficulty} />
        </span>
        <span className="mission-card__xp">+{mission.xp} XP</span>
      </div>
    </Link>
  )
}
