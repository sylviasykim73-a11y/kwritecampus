import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Header from '../components/Header'
import { useLanguage } from '../hooks/useLanguage'
import { useProgress } from '../hooks/useProgress'
import { getMissionById } from '../data/missions'
import missions from '../data/missions'

export default function Result() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { t } = useLanguage()
  const { data, getLastWritingForMission } = useProgress()
  const mission = getMissionById(id)

  useEffect(() => {
    if (!mission) navigate('/', { replace: true })
  }, [mission, navigate])

  if (!mission) return null

  const writing = getLastWritingForMission(mission.id)
  const nextMission = missions.find((m) => m.id === mission.id + 1)
  const cheer = t.result.cheer[mission.id % t.result.cheer.length]

  return (
    <div className="app-shell">
      <Header showBack backTo="/" />
      <main className="narrow-container result-page">
        <h1 className="result-title">{t.result.title}</h1>

        <div className="result-stats">
          <span className="result-pill" aria-hidden="false">
            ⭐ +{mission.xp} {t.result.xpEarned}
          </span>
          <span className="result-pill">
            🔥 {data.streak} {t.result.streak}
          </span>
        </div>

        {writing && (
          <div className="result-writing">
            <div className="result-writing__label">{t.result.myWriting}</div>
            <div className="result-writing__text">{writing.text}</div>
          </div>
        )}

        <p className="result-cheer">{cheer}</p>

        <div className="result-actions">
          <button
            type="button"
            className="btn btn-secondary btn-block"
            onClick={() => navigate(`/mission/${mission.id}`)}
          >
            {t.result.retry}
          </button>
          {nextMission && (
            <Link to={`/mission/${nextMission.id}`} className="btn btn-primary btn-block">
              {t.result.nextMission}
            </Link>
          )}
          <Link to="/" className="btn btn-ghost btn-block">
            {t.result.home}
          </Link>
        </div>
      </main>
    </div>
  )
}
