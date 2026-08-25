import { createContext, useContext, useMemo, useState } from 'react'
import { loadData, saveData } from '../utils/storage'
import { computeNextStreak, getTodayDateString } from '../utils/streak'
import missions from '../data/missions'

const ProgressContext = createContext(null)

export function ProgressProvider({ children }) {
  const [data, setData] = useState(() => loadData())

  const persist = (next) => {
    setData(next)
    saveData(next)
    return next
  }

  const isMissionCompleted = (missionId) => data.completedMissions.includes(Number(missionId))

  const getMissionStepProgress = (missionId) => data.missionProgress[String(missionId)] || 0

  const setMissionStepProgress = (missionId, stepIndex) => {
    persist({
      ...data,
      missionProgress: {
        ...data.missionProgress,
        [String(missionId)]: Math.max(stepIndex, data.missionProgress[String(missionId)] || 0),
      },
    })
  }

  const completeMission = (missionId, xpAmount, writingText) => {
    const idNum = Number(missionId)
    const alreadyCompleted = data.completedMissions.includes(idNum)
    const today = getTodayDateString()
    const { streak, lastStudyDate } = computeNextStreak(data.streak, data.lastStudyDate, today)

    const nextWritingHistory = writingText
      ? [...data.writingHistory, { missionId: idNum, text: writingText, date: today }]
      : data.writingHistory

    const next = {
      ...data,
      xp: alreadyCompleted ? data.xp : data.xp + xpAmount,
      streak,
      lastStudyDate,
      completedMissions: alreadyCompleted ? data.completedMissions : [...data.completedMissions, idNum],
      missionProgress: {
        ...data.missionProgress,
        [String(idNum)]: 5,
      },
      writingHistory: nextWritingHistory,
    }
    return persist(next)
  }

  const getLastWritingForMission = (missionId) => {
    const entries = data.writingHistory.filter((w) => w.missionId === Number(missionId))
    return entries.length > 0 ? entries[entries.length - 1] : null
  }

  const getRecommendedMission = () => {
    const next = missions.find((m) => !data.completedMissions.includes(m.id))
    return next || null
  }

  const progressCount = data.completedMissions.length
  const totalMissions = missions.length

  const value = useMemo(
    () => ({
      data,
      isMissionCompleted,
      getMissionStepProgress,
      setMissionStepProgress,
      completeMission,
      getLastWritingForMission,
      getRecommendedMission,
      progressCount,
      totalMissions,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [data]
  )

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider')
  return ctx
}
