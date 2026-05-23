import { ENDING_TYPES } from "../data/story"

function EndingScreen({ scene, stats, history, inventory, onRestart }) {
  const type = ENDING_TYPES[scene.endingType] || ENDING_TYPES.neutral
  const survived = scene.endingType !== "bad"

  return (
    <div className="ending">
      <div className="ending__badge" style={{ borderColor: type.color, color: type.color }}>
        {type.label}
      </div>

      <h1 className="ending__title">{scene.endingTitle}</h1>
      <p className="ending__text">{scene.endingText}</p>
      <p className="ending__story">{scene.text}</p>

      {/* Stats summary */}
      <div className="ending__stats">
        <div className="ending__stat">
          <span className="ending__stat-icon">❤️</span>
          <span>Santé finale</span>
          <strong style={{ color: stats.health < 30 ? "var(--danger)" : "var(--income)" }}>
            {Math.round(stats.health)}%
          </strong>
        </div>
        <div className="ending__stat">
          <span className="ending__stat-icon">🎒</span>
          <span>Objets collectés</span>
          <strong>{inventory.length}</strong>
        </div>
        <div className="ending__stat">
          <span className="ending__stat-icon">🗺️</span>
          <span>Choix effectués</span>
          <strong>{history.length}</strong>
        </div>
      </div>

      {/* Journey recap */}
      {history.length > 0 && (
        <details className="ending__history">
          <summary>📜 Revoir mon parcours</summary>
          <ol>
            {history.map((h, i) => (
              <li key={i}>{h.choiceText}</li>
            ))}
          </ol>
        </details>
      )}

      <button className="btn-restart" onClick={onRestart}>
        🔄 Recommencer l'aventure
      </button>
    </div>
  )
}

export default EndingScreen
