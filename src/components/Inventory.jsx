const ITEM_ICONS = {
  "couverture":   { icon: "🛡️", color: "#60a5fa" },
  "briquet":      { icon: "🔥", color: "#f97316" },
  "eau propre":   { icon: "💧", color: "#38bdf8" },
  "eau filtrée":  { icon: "🫙", color: "#38bdf8" },
  "radio":        { icon: "📻", color: "#a78bfa" },
  "allumettes":   { icon: "🕯️", color: "#fbbf24" },
}

function Inventory({ items }) {
  if (items.length === 0) return (
    <div className="inventory">
      <p className="inventory__empty">— Aucun objet —</p>
    </div>
  )

  return (
    <div className="inventory">
      {items.map((item, idx) => {
        const cfg = ITEM_ICONS[item] || { icon: "📦", color: "var(--text-muted)" }
        return (
          <div
            key={item}
            className="inventory__item"
            style={{ animationDelay: `${idx * 60}ms` }}
          >
            <span
              className="inventory__item-icon"
              style={{ filter: `drop-shadow(0 0 6px ${cfg.color})` }}
            >
              {cfg.icon}
            </span>
            <span className="inventory__item-name">{item}</span>
          </div>
        )
      })}
    </div>
  )
}

export default Inventory
