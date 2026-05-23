const BG_CONFIGS = {
  dawn:         { gradient: "linear-gradient(160deg,#1a0a00 0%,#7c3500 40%,#ff8c42 70%,#ffd27d 100%)", icon: "🌅" },
  forest_ground:{ gradient: "linear-gradient(160deg,#0d1f0a 0%,#1a3d10 50%,#2d5a1b 100%)", icon: "🌲" },
  panorama:     { gradient: "linear-gradient(160deg,#0a1628 0%,#1a3a5c 40%,#2d7a4f 70%,#3d9a5f 100%)", icon: "🏔️" },
  creek:        { gradient: "linear-gradient(160deg,#0a1a2a 0%,#1a3a5a 40%,#2a7a8a 70%,#4ab8c8 100%)", icon: "💧" },
  shelter_night:{ gradient: "linear-gradient(160deg,#050810 0%,#0d1520 50%,#1a2535 100%)", icon: "🌙" },
  campfire:     { gradient: "linear-gradient(160deg,#0d0500 0%,#2d1200 40%,#7c3500 70%,#cc6600 100%)", icon: "🔥" },
  cold_night:   { gradient: "linear-gradient(160deg,#050810 0%,#0a1020 40%,#142030 100%)", icon: "❄️" },
  dark_forest:  { gradient: "linear-gradient(160deg,#020508 0%,#080f10 50%,#101820 100%)", icon: "🌑" },
  forest_floor: { gradient: "linear-gradient(160deg,#0d1f0a 0%,#1a3d10 40%,#2d5a1b 100%)", icon: "🍂" },
  berries:      { gradient: "linear-gradient(160deg,#1a0520 0%,#3d1060 40%,#6a2090 100%)", icon: "🫐" },
  mushrooms:    { gradient: "linear-gradient(160deg,#1a0f00 0%,#3d2500 40%,#7a5000 100%)", icon: "🍄" },
  trail:        { gradient: "linear-gradient(160deg,#0a1a0a 0%,#1a3520 40%,#2a5030 100%)", icon: "🛤️" },
  ravine:       { gradient: "linear-gradient(160deg,#1a0a00 0%,#3d1500 40%,#5a2500 100%)", icon: "⛰️" },
  river:        { gradient: "linear-gradient(160deg,#050d15 0%,#0a2030 40%,#1a4060 70%,#2a6080 100%)", icon: "🏞️" },
  treetop:      { gradient: "linear-gradient(160deg,#050d15 0%,#0a2540 40%,#1a4a6a 70%,#4a9aaa 100%)", icon: "🌳" },
  forest_night: { gradient: "linear-gradient(160deg,#02050a 0%,#050d15 50%,#0a1525 100%)", icon: "🦊" },
  cabin:        { gradient: "linear-gradient(160deg,#0d0a00 0%,#2d2000 40%,#5a4000 70%,#8a6020 100%)", icon: "🏠" },
  sick:         { gradient: "linear-gradient(160deg,#0a1500 0%,#153000 40%,#204500 100%)", icon: "🤢" },
  rescue:       { gradient: "linear-gradient(160deg,#002040 0%,#004080 40%,#0060b0 70%,#4090d0 100%)", icon: "🚁" },
  farm:         { gradient: "linear-gradient(160deg,#0d1500 0%,#253a00 40%,#4a7010 70%,#7aa030 100%)", icon: "🌾" },
  road:         { gradient: "linear-gradient(160deg,#0a0a0a 0%,#1a1a2a 40%,#2a2a4a 70%,#4a6080 100%)", icon: "🛣️" },
  forest_day:   { gradient: "linear-gradient(160deg,#0d1f0a 0%,#1a4010 40%,#2d6020 70%,#4a8030 100%)", icon: "☀️" },
}

function SceneView({ bg, animating }) {
  const config = BG_CONFIGS[bg] || BG_CONFIGS.forest_day

  return (
    <div
      className={`scene-bg ${animating ? "scene-bg--fade" : ""}`}
      style={{ background: config.gradient }}
    >
      {/* Atmospheric layers */}
      <div className="scene-bg__noise" />
      <div className="scene-bg__vignette" />

      {/* Central icon */}
      <div className="scene-bg__icon">{config.icon}</div>

      {/* Particles */}
      <div className="scene-bg__particles">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="particle" style={{ "--i": i }} />
        ))}
      </div>
    </div>
  )
}

export default SceneView
