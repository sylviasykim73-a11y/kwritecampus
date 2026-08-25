function toLocalDateString(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function getTodayDateString() {
  return toLocalDateString(new Date())
}

function daysBetween(dateStrA, dateStrB) {
  const a = new Date(`${dateStrA}T00:00:00`)
  const b = new Date(`${dateStrB}T00:00:00`)
  const diffMs = b.getTime() - a.getTime()
  return Math.round(diffMs / (1000 * 60 * 60 * 24))
}

/**
 * Computes the next streak value given the previous streak state.
 * Rules: same day -> no change; consecutive day -> +1; gap -> reset to 1.
 */
export function computeNextStreak(prevStreak, lastStudyDate, today = getTodayDateString()) {
  if (!lastStudyDate) {
    return { streak: 1, lastStudyDate: today }
  }
  const diff = daysBetween(lastStudyDate, today)
  if (diff === 0) {
    return { streak: prevStreak || 1, lastStudyDate }
  }
  if (diff === 1) {
    return { streak: (prevStreak || 0) + 1, lastStudyDate: today }
  }
  return { streak: 1, lastStudyDate: today }
}
