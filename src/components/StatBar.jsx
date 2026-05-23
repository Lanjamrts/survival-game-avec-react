function StatBar({ icon, label, value, color }) {
  const pct = Math.max(0, Math.min(100, value))
  const low = pct < 25
  const mid = pct < 50

  return (
    <div className="stat-bar">
      <div className="stat-bar__label">
        <span>{icon}</span>
        <span>{label}</span>
      </div>
      <div className="stat-bar__track">
        <div
          className="stat-bar__fill"
          style={{
            width: `${pct}%`,
            background: low ? "var(--danger)" : mid ? "var(--warn)" : color,
          }}
        />
      </div>
      <span className="stat-bar__val" style={{ color: low ? "var(--danger)" : "var(--text-muted)" }}>
        {Math.round(pct)}
      </span>
    </div>
  )
}

export default StatBar
