/**
 * Picks a message from a translation-provided list, cycling by attempt count
 * so repeated retries don't feel robotic but stay deterministic per attempt.
 */
export function pickMessage(list, index = 0) {
  if (!list || list.length === 0) return ''
  return list[Math.min(index, list.length - 1)]
}

export function pickRandom(list) {
  if (!list || list.length === 0) return ''
  return list[Math.floor(Math.random() * list.length)]
}
