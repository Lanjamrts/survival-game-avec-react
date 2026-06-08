import { ENDING_TYPES } from "../data/story"

function EndingScreen({ scene, stats, history, inventory, onRestart }) {
  const type    = ENDING_TYPES[scene.endingType] || ENDING_TYPES.neutral
  const survived = scene.endingType !== "bad"

  const titleColor = scene.endingType === "good"
    ? "var(--income)"
    : scene.endingType === "bad"
    ? "var(--danger)"
    : "var(--gold)"

  return (
    <div className="ending">

      {/* Outcome badge */}
      <div
        className="ending__badge"
        style={{
          borderColor: type.color,
          color:       type.color,
          boxShadow:   `0 0 20px ${type.color}33`,
        }}
      >
        <span>{type.emoji || (survived ? "✦" : "✕")}</span>
        <span>{type.label}</span>
      </div>

      {/* Title */}
      <h1
        className="ending__title"
        style={{
          color:      titleColor,
          textShadow: `0 0 40px ${titleColor}55`,
        }}
      >
        {scene.endingTitle}
      </h1>

      {/* Flavor text */}
      <p className="ending__text">{scene.endingText}</p>
      <p className="ending__story">{scene.text}</p>

      {/* Stats summary */}
      <div className="ending__stats">
        <div
          className="ending__stat"
          style={{ borderColor: stats.health < 30 ? "rgba(248,113,113,0.3)" : "rgba(74,222,128,0.15)" }}
        >
          <span>❤️</span>
          <span>Santé finale</span>
          <strong style={{ color: stats.health < 30 ? "var(--danger)" : "var(--income)" }}>
            {Math.round(stats.health)}%
          </strong>
        </div>

        <div className="ending__stat">
          <span>🗺️</span>
          <span>Décisions</span>
          <strong>{history.length}</strong>
        </div>

        <div className="ending__stat">
          <span>🎒</span>
          <span>Objets</span>
          <strong>{inventory.length}</strong>
        </div>

        <div className="ending__stat">
          <span>💧</span>
          <span>Soif restante</span>
          <strong style={{ color: stats.thirst < 30 ? "var(--danger)" : "var(--blue)" }}>
            {Math.round(stats.thirst)}%
          </strong>
        </div>
      </div>

      {/* Journey recap */}
      {history.length > 0 && (
        <details className="ending__history">
          <summary>Journal de survie</summary>
          <ol>
            {history.map((h, i) => (
              <li key={i}>{h.choiceText}</li>
            ))}
          </ol>
        </details>
      )}

      {/* Restart */}
      <button className="btn-restart" onClick={onRestart}>
        <span className="restart-icon">↻</span>
        <span>Recommencer l'aventure</span>
      </button>
    </div>
  )
}

export default EndingScreen
