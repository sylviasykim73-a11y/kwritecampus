export default function Encouragement({ message }) {
  if (!message) return null

  return (
    <div className="encouragement-banner" role="status" aria-live="polite">
      {message}
    </div>
  )
}
