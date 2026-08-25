export default function FeedbackCard({ status, message, subMessage }) {
  if (!status) return null

  return (
    <div className={`feedback-card ${status}`} role="status" aria-live="polite">
      <div>{message}</div>
      {subMessage && <div className="feedback-card__sub">{subMessage}</div>}
    </div>
  )
}
