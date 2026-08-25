export default function StreakBadge({ streak, label }) {
  return (
    <div className="stat-item">
      <span className="stat-item__value" aria-hidden="true">
        🔥 {streak}
      </span>
      <span className="stat-item__label">{label}</span>
    </div>
  )
}
