const ITEM_ICONS = {
  "couverture": "🛡️",
  "briquet": "🔥",
  "eau propre": "💧",
  "eau filtrée": "🫙",
  "radio": "📻",
  "allumettes": "🕯️",
}

function Inventory({ items }) {
  if (items.length === 0) return (
    <div className="inventory">
      <p className="inventory__empty">Aucun objet</p>
    </div>
  )

  return (
    <div className="inventory">
      {items.map((item) => (
        <div key={item} className="inventory__item">
          <span>{ITEM_ICONS[item] || "📦"}</span>
          <span>{item}</span>
        </div>
      ))}
    </div>
  )
}

export default Inventory
