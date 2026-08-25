/**
 * Normalizes user input for lenient comparison:
 * trims, collapses whitespace, and strips common trailing punctuation.
 * Does NOT attempt real Korean grammar analysis.
 */
export function normalize(text) {
  if (!text) return ''
  return text
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[.!?,~ㆍ·]+$/g, '')
    .toLowerCase()
}
