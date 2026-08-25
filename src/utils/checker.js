import { normalize } from './normalizeKorean'

/**
 * Checks an answer against a list of accepted answers.
 * mode 'exact'    -> normalized string must match one of acceptedAnswers (used for
 *                     fill-in-the-blank / sentence-reorder questions).
 * mode 'contains' -> user's answer must contain at least one of the target
 *                     expressions somewhere in the text (used for expression-focused
 *                     questions where phrasing may vary).
 */
export function checkAnswer({ userInput, acceptedAnswers = [], mode = 'exact' }) {
  const normalizedInput = normalize(userInput)
  if (!normalizedInput) return false

  if (mode === 'contains') {
    return acceptedAnswers.some((ans) => normalizedInput.includes(normalize(ans)))
  }

  return acceptedAnswers.some((ans) => normalize(ans) === normalizedInput)
}

/**
 * Rule-based (non pass/fail) check for free writing.
 * Returns a breakdown so the UI can show partial encouragement instead of a
 * binary success/fail.
 */
export function checkFreeWriting({
  text,
  minLength = 8,
  requiredExpressions = [],
  suggestedExpressions = [],
}) {
  const trimmed = (text || '').trim()
  const passedMinimum = trimmed.length >= minLength

  const usedRequiredExpression =
    requiredExpressions.length === 0 ||
    requiredExpressions.some((expr) => trimmed.includes(expr))

  const endingPattern = /(요|다|니다|까요|을까요|ㄹ까요)[.!?~]?$/
  const hasSentenceEnding = endingPattern.test(trimmed.replace(/\s+$/, ''))

  const missingSuggestions = suggestedExpressions.filter((expr) => !trimmed.includes(expr))
  const needsSuggestion =
    suggestedExpressions.length > 0 && !suggestedExpressions.some((expr) => trimmed.includes(expr))

  return {
    passedMinimum,
    usedRequiredExpression,
    hasSentenceEnding,
    missingSuggestions,
    needsSuggestion,
  }
}
