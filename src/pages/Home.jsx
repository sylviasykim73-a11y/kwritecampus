import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Header from '../components/Header'
import BottomNav from '../components/BottomNav'
import XPBadge from '../components/XPBadge'
import StreakBadge from '../components/StreakBadge'
import ProgressBar from '../components/ProgressBar'
import MissionCard from '../components/MissionCard'
import { useLanguage } from '../hooks/useLanguage'
import { useProgress } from '../hooks/useProgress'
import missions from '../data/missions'

export default function Home() {
  const { language, t } = useLanguage()
  const { data, isMissionCompleted, getRecommendedMission, progressCount, totalMissions } = useProgress()
  const location = useLocation()

  useEffect(() => {
    if (location.hash === '#missions') {
      const el = document.getElementById('missions')
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [location])

  const recommended = getRecommendedMission()

  return (
    <div className="app-shell app-shell--with-nav">
      <Header />
      <main className="container">
        <section className="stats-card" aria-label={t.home.progressLabel}>
          <StreakBadge streak={data.streak} label={t.home.streakLabel} />
          <XPBadge xp={data.xp} label={t.home.xpLabel} />
          <div className="stat-item">
            <span className="stat-item__value">
              {progressCount}/{totalMissions}
            </span>
            <span className="stat-item__label">{t.home.progressLabel}</span>
          </div>
        </section>
        <ProgressBar value={progressCount} max={totalMissions} label={t.home.progressLabel} />

        {recommended ? (
          <>
            <h2 className="section-heading">{t.home.todayMission}</h2>
            <div className="featured-card">
              <div className="featured-card__eyebrow">Mission {String(recommended.id).padStart(2, '0')}</div>
              <div className="featured-card__title">
                {language === 'ko' ? recommended.titleKo : recommended.titleEn}
              </div>
              <div className="featured-card__subtitle">
                {language === 'ko' ? recommended.titleEn : recommended.titleKo}
              </div>
              <div className="featured-card__meta">
                <span aria-hidden="true">
                  {'★'.repeat(recommended.difficulty)}
                  {'☆'.repeat(3 - recommended.difficulty)}
                </span>
                <span>
                  5 {t.home.steps} · {t.home.aboutMin}
                </span>
              </div>
              <Link to={`/mission/${recommended.id}`} className="featured-card__cta">
                {t.home.startMission}
              </Link>
            </div>
          </>
        ) : (
          <div className="empty-state" style={{ marginTop: 24 }}>
            {t.home.allDone}
          </div>
        )}

        <h2 className="section-heading" id="missions">
          {t.home.allMissions}
        </h2>
        <div className="mission-grid">
          {missions.map((mission) => (
            <MissionCard key={mission.id} mission={mission} completed={isMissionCompleted(mission.id)} />
          ))}
        </div>
      </main>
      <BottomNav />
    </div>
  )
}
