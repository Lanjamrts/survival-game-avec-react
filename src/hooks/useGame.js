import { useState, useCallback } from "react"
import { SCENES, STARTING_STATS } from "../data/story"

export function useGame() {
  const [sceneId, setSceneId] = useState("start")
  const [stats, setStats] = useState(STARTING_STATS)
  const [inventory, setInventory] = useState([])
  const [history, setHistory] = useState([])
  const [animating, setAnimating] = useState(false)

  const scene = SCENES[sceneId]

  const choose = useCallback((choice) => {
    if (animating) return
    setAnimating(true)

    // Apply effects from the choice itself
    if (choice.effect) applyEffect(choice.effect)

    // Record history
    setHistory(h => [...h, { sceneId, choiceText: choice.text }])

    // Navigate after a short delay for animation
    setTimeout(() => {
      setSceneId(choice.next)
      // Apply effects from the destination scene
      const nextScene = SCENES[choice.next]
      if (nextScene?.effect) applyEffect(nextScene.effect)
      setAnimating(false)
    }, 350)
  }, [sceneId, animating])

  function applyEffect(effect) {
    if (effect.inventory) {
      setInventory(inv => {
        const toAdd = effect.inventory.filter(i => !inv.includes(i))
        return [...inv, ...toAdd]
      })
    }
    if (effect.inventory_remove) {
      setInventory(inv => inv.filter(i => !effect.inventory_remove.includes(i)))
    }
    setStats(s => ({
      health:  clamp((s.health  ?? 100) + (effect.health  ?? 0)),
      thirst:  clamp((s.thirst  ?? 70)  + (effect.thirst  ?? 0)),
      food:    clamp((s.food    ?? 60)  + (effect.food    ?? 0)),
      stamina: clamp((s.stamina ?? 80)  + (effect.stamina ?? 0)),
    }))
  }

  function clamp(v) { return Math.max(0, Math.min(100, v)) }

  function restart() {
    setSceneId("start")
    setStats(STARTING_STATS)
    setInventory([])
    setHistory([])
    setAnimating(false)
  }

  return { scene, stats, inventory, history, animating, choose, restart }
}
