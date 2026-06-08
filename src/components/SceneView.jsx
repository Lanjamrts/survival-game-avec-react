import { useEffect, useRef } from "react"

const BG_CONFIGS = {
  dawn:          { gradient: "linear-gradient(160deg,#150800 0%,#5c2800 35%,#c4611d 65%,#f0a24a 85%,#ffd89b 100%)", icon: "🌅", particleColor: "rgba(255,180,80,0.6)" },
  forest_ground: { gradient: "linear-gradient(160deg,#060e04 0%,#102808 45%,#1e4810 75%,#2d6618 100%)", icon: "🌲", particleColor: "rgba(80,200,80,0.4)" },
  panorama:      { gradient: "linear-gradient(160deg,#060d1a 0%,#102840 40%,#1a5038 65%,#287848 100%)", icon: "🏔️", particleColor: "rgba(100,180,180,0.4)" },
  creek:         { gradient: "linear-gradient(160deg,#040d18 0%,#0a2840 40%,#155a6a 65%,#2898b0 100%)", icon: "💧", particleColor: "rgba(80,180,220,0.6)" },
  shelter_night: { gradient: "linear-gradient(160deg,#020408 0%,#060e18 45%,#0e1c30 100%)", icon: "🌙", particleColor: "rgba(150,150,255,0.4)" },
  campfire:      { gradient: "linear-gradient(160deg,#0a0300 0%,#230d00 40%,#6a2800 65%,#b85500 100%)", icon: "🔥", particleColor: "rgba(255,120,30,0.7)" },
  cold_night:    { gradient: "linear-gradient(160deg,#020408 0%,#060c18 40%,#0e1828 100%)", icon: "❄️", particleColor: "rgba(180,220,255,0.5)" },
  dark_forest:   { gradient: "linear-gradient(160deg,#010204 0%,#040810 45%,#080f18 100%)", icon: "🌑", particleColor: "rgba(60,80,60,0.3)" },
  forest_floor:  { gradient: "linear-gradient(160deg,#060e04 0%,#102808 40%,#1e4810 100%)", icon: "🍂", particleColor: "rgba(180,120,40,0.5)" },
  berries:       { gradient: "linear-gradient(160deg,#0e0315 0%,#280a40 40%,#4a1870 100%)", icon: "🫐", particleColor: "rgba(160,80,220,0.5)" },
  mushrooms:     { gradient: "linear-gradient(160deg,#0e0700 0%,#2a1800 40%,#5a3800 100%)", icon: "🍄", particleColor: "rgba(200,140,40,0.5)" },
  trail:         { gradient: "linear-gradient(160deg,#060e06 0%,#102415 40%,#1c3c22 100%)", icon: "🛤️", particleColor: "rgba(100,160,80,0.4)" },
  ravine:        { gradient: "linear-gradient(160deg,#0e0600 0%,#2a0e00 40%,#401800 100%)", icon: "⛰️", particleColor: "rgba(180,120,60,0.4)" },
  river:         { gradient: "linear-gradient(160deg,#030810 0%,#061520 40%,#0e3050 65%,#1a4e6e 100%)", icon: "🏞️", particleColor: "rgba(60,160,220,0.5)" },
  treetop:       { gradient: "linear-gradient(160deg,#030810 0%,#081c30 40%,#103858 65%,#2a7a92 100%)", icon: "🌳", particleColor: "rgba(60,180,180,0.4)" },
  forest_night:  { gradient: "linear-gradient(160deg,#010306 0%,#030810 45%,#060f1e 100%)", icon: "🦊", particleColor: "rgba(220,120,40,0.4)" },
  cabin:         { gradient: "linear-gradient(160deg,#080600 0%,#201500 40%,#402e00 65%,#6a4c10 100%)", icon: "🏠", particleColor: "rgba(220,160,60,0.5)" },
  sick:          { gradient: "linear-gradient(160deg,#060e00 0%,#0e2200 40%,#183200 100%)", icon: "🤢", particleColor: "rgba(100,200,80,0.3)" },
  rescue:        { gradient: "linear-gradient(160deg,#001830 0%,#003060 40%,#005090 65%,#2878c0 100%)", icon: "🚁", particleColor: "rgba(80,160,255,0.6)" },
  farm:          { gradient: "linear-gradient(160deg,#080e00 0%,#182800 40%,#305208 65%,#5a8018 100%)", icon: "🌾", particleColor: "rgba(200,200,60,0.5)" },
  road:          { gradient: "linear-gradient(160deg,#060606 0%,#101020 40%,#1a1a38 65%,#304060 100%)", icon: "🛣️", particleColor: "rgba(80,120,180,0.4)" },
  forest_day:    { gradient: "linear-gradient(160deg,#060e04 0%,#102e08 40%,#1e4c14 65%,#306020 100%)", icon: "☀️", particleColor: "rgba(255,220,80,0.5)" },
}

function SceneView({ bg, animating }) {
  const config = BG_CONFIGS[bg] || BG_CONFIGS.forest_day
  const prevBg = useRef(bg)

  useEffect(() => { prevBg.current = bg }, [bg])

  return (
    <div
      className={`scene-bg ${animating ? "scene-bg--fade" : ""}`}
      style={{ background: config.gradient }}
    >
      {/* Top accent bar */}
      <div className="scene-bg__topbar" />

      {/* Atmospheric layers */}
      <div className="scene-bg__noise" />
      <div className="scene-bg__vignette" />

      {/* Central icon */}
      <div className="scene-bg__icon">{config.icon}</div>

      {/* Floating particles */}
      <div className="scene-bg__particles">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              "--i": i,
              background: config.particleColor,
            }}
          />
        ))}
      </div>

      {/* Bottom fade */}
      <div className="scene-bg__bottom-fade" />

      {/* Scene label pill */}
      <div className="scene-bg__label">
        <span className="scene-bg__label-icon">{config.icon}</span>
        <span className="scene-bg__label-text">{bg?.replace(/_/g, ' ')}</span>
      </div>
    </div>
  )
}

export default SceneView
