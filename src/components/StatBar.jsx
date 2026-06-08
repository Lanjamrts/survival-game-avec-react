function StatBar({ icon, label, value, color }) {
  const pct = Math.max(0, Math.min(100, value))
  const low  = pct < 25
  const mid  = pct < 50

  const fillColor = low ? "var(--danger)" : mid ? "var(--warn)" : color
  const glowColor = low ? "var(--danger-glow)" : mid ? "var(--warn-glow)" : `${color}55`

  return (
    <div className={`stat-bar${low ? " stat-bar--low" : ""}`}>
      <div className="stat-bar__label">
        <span className="stat-bar__icon">{icon}</span>
        <span>{label}</span>
      </div>

      <div className="stat-bar__track">
        <div
          className="stat-bar__fill"
          style={{
            width: `${pct}%`,
            background: fillColor,
            boxShadow: `0 0 6px ${fillColor}, 0 0 14px ${glowColor}`,
          }}
        />
      </div>

      <span
        className="stat-bar__val"
        style={{ color: low ? "var(--danger)" : mid ? "var(--warn)" : "var(--text-muted)" }}
      >
        {Math.round(pct)}
      </span>
    </div>
  )
}

export default StatBar
