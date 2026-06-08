import { useGame } from "./hooks/useGame"
import SceneView from "./components/SceneView"
import StatBar from "./components/StatBar"
import Inventory from "./components/Inventory"
import EndingScreen from "./components/EndingScreen"

function App() {
  const { scene, stats, inventory, history, animating, choose, restart } = useGame()

  if (!scene) return (
    <div className="loading">Chargement</div>
  )

  return (
    <>
      {/* Ambient background orbs */}
      <div className="game-bg-ambient" aria-hidden="true" />

      <div className="game">
        {/* ── Sidebar ── */}
        <aside className="sidebar">

          {/* Brand */}
          <div className="sidebar__brand">
            <div className="sidebar__brand-title">◈ Survival</div>
            <div className="sidebar__brand-sub">Jeu de survie narratif</div>
          </div>

          {/* Stats */}
          <div className="sidebar__section">
            <h3 className="sidebar__title">État du survivant</h3>
            <StatBar icon="❤️" label="Santé"   value={stats.health}  color="#f87171" />
            <StatBar icon="💧" label="Soif"    value={stats.thirst}  color="#60a5fa" />
            <StatBar icon="🍖" label="Faim"    value={stats.food}    color="#fbbf24" />
            <StatBar icon="⚡" label="Énergie" value={stats.stamina} color="#34d399" />
          </div>

          {/* Inventory */}
          <div className="sidebar__section">
            <h3 className="sidebar__title">Inventaire</h3>
            <Inventory items={inventory} />
          </div>

          {/* History */}
          <div className="sidebar__section sidebar__section--history">
            <h3 className="sidebar__title">Derniers choix</h3>
            <div className="history-list">
              {history.length === 0
                ? <p className="history-empty">Aucun choix encore…</p>
                : history.slice(-5).map((h, i) => (
                    <div key={i} className="history-item">
                      <span className="history-item__num">
                        {history.length - (history.slice(-5).length - 1 - i)}
                      </span>
                      <span className="history-item__arrow">▸</span>
                      <span>{h.choiceText}</span>
                    </div>
                  ))
              }
            </div>
          </div>
        </aside>

        {/* ── Main panel ── */}
        <main className="main-panel">
          <SceneView bg={scene.bg} animating={animating} />

          <div className={`scene-content ${animating ? "scene-content--fade" : ""}`}>
            {scene.ending ? (
              <EndingScreen
                scene={scene}
                stats={stats}
                history={history}
                inventory={inventory}
                onRestart={restart}
              />
            ) : (
              <>
                <h2 className="scene-title">{scene.title}</h2>
                <p className="scene-text">{scene.text}</p>

                <div className="choices">
                  {scene.choices?.map((choice, i) => (
                    <button
                      key={i}
                      className="choice-btn"
                      onClick={() => choose(choice)}
                      disabled={animating}
                      style={{ animationDelay: `${i * 90}ms` }}
                    >
                      <span className="choice-btn__num">0{i + 1}</span>
                      <span className="choice-btn__text">{choice.text}</span>
                      <span className="choice-btn__arrow">›</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </>
  )
}

export default App
