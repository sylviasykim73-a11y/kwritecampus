export default function XPBadge({ xp, label }) {
  return (
    <div className="stat-item">
      <span className="stat-item__value" aria-hidden="true">
        ⭐ {xp}
      </span>
      <span className="stat-item__label">{label}</span>
    </div>
  )
}
