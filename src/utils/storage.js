const STORAGE_KEY = 'kwrite_campus_data_v1'

const DEFAULT_DATA = {
  language: 'ko',
  xp: 0,
  streak: 0,
  lastStudyDate: null,
  completedMissions: [],
  missionProgress: {},
  writingHistory: [],
}

export function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...DEFAULT_DATA }
    const parsed = JSON.parse(raw)
    return { ...DEFAULT_DATA, ...parsed }
  } catch {
    return { ...DEFAULT_DATA }
  }
}

export function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    // localStorage unavailable (private mode, quota, etc.) — fail silently
  }
}

export function updateData(updater) {
  const current = loadData()
  const next = typeof updater === 'function' ? updater(current) : { ...current, ...updater }
  saveData(next)
  return next
}

export function clearData() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // ignore
  }
}
