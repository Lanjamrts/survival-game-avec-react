import { useGame } from "./hooks/useGame"
import SceneView from "./components/SceneView"
import StatBar from "./components/StatBar"
import Inventory from "./components/Inventory"
import EndingScreen from "./components/EndingScreen"

function App() {
  const { scene, stats, inventory, history, animating, choose, restart } = useGame()

  if (!scene) return <div className="loading">Chargement…</div>

  return (
    <div className="game">
      {/* ── Sidebar gauche : stats + inventaire ── */}
      <aside className="sidebar">
        <div className="sidebar__section">
          <h3 className="sidebar__title">📊 État</h3>
          <StatBar icon="❤️" label="Santé"    value={stats.health}  color="#ef4444" />
          <StatBar icon="💧" label="Soif"     value={stats.thirst}  color="#3b82f6" />
          <StatBar icon="🍖" label="Faim"     value={stats.food}    color="#f59e0b" />
          <StatBar icon="⚡" label="Énergie"  value={stats.stamina} color="#10b981" />
        </div>

        <div className="sidebar__section">
          <h3 className="sidebar__title">🎒 Inventaire</h3>
          <Inventory items={inventory} />
        </div>

        <div className="sidebar__section sidebar__section--history">
          <h3 className="sidebar__title">🗺️ Choix ({history.length})</h3>
          <div className="history-list">
            {history.length === 0 && <p className="history-empty">Aucun choix encore</p>}
            {history.slice(-4).map((h, i) => (
              <div key={i} className="history-item">
                <span className="history-item__arrow">→</span>
                <span>{h.choiceText}</span>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* ── Zone principale ── */}
      <main className="main-panel">
        {/* Illustration */}
        <SceneView bg={scene.bg} animating={animating} />

        {/* Contenu scène ou fin */}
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
                    style={{ animationDelay: `${i * 80}ms` }}
                  >
                    <span className="choice-btn__text">{choice.text}</span>
                    <span className="choice-btn__arrow">→</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
