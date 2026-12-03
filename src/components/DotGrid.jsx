import { useEffect, useRef } from 'react'

/**
 * Interactive dot-grid background.
 * Dots near the cursor swell, warm to the accent red and drift away from it,
 * then ease back. Only runs on devices with a real pointer and when reduced
 * motion is off — otherwise the static CSS dots on <body> stay in place.
 */

const GAP = 24 // must match background-size in index.css
const RADIUS = 120 // cursor influence radius, px
const PUSH = 4 // max displacement, px
const BASE = [224, 219, 207] // #e0dbcf — resting dot colour (matches index.css)
const HOT = [208, 57, 63] // --color-spec
const BASE_R = 1.1
const MAX_R = 2.3
const MAX_TINT = 0.5 // how far dots shift toward the accent red (0–1); kept low so text stays readable

export default function DotGrid() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reduced) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    document.documentElement.classList.add('has-dot-canvas')

    let w = 0
    let h = 0
    let dpr = 1
    // Target (real) and smoothed cursor positions, plus an "energy" 0→1 that fades in/out
    const target = { x: -9999, y: -9999 }
    const cur = { x: -9999, y: -9999 }
    let energy = 0
    let wantEnergy = 0
    let frame = 0

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw()
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      // Same positions as the CSS dots (every 24px from the page origin), scrolling with the page
      const offY = -(window.scrollY % GAP)
      const r2 = RADIUS * RADIUS

      for (let y = offY; y < h + GAP; y += GAP) {
        for (let x = 0; x < w + GAP; x += GAP) {
          const dx = x - cur.x
          const dy = y - cur.y
          const d2 = dx * dx + dy * dy

          if (energy > 0.001 && d2 < r2) {
            const d = Math.sqrt(d2) || 1
            // Smooth falloff: 1 at the cursor, 0 at the edge
            const t = (1 - d / RADIUS) ** 2 * energy
            const px = x + (dx / d) * PUSH * t
            const py = y + (dy / d) * PUSH * t
            const r = BASE_R + (MAX_R - BASE_R) * t
            const c = BASE.map((b, i) => Math.round(b + (HOT[i] - b) * Math.min(MAX_TINT, t * 0.9)))
            ctx.fillStyle = `rgb(${c[0]},${c[1]},${c[2]})`
            ctx.beginPath()
            ctx.arc(px, py, r, 0, Math.PI * 2)
            ctx.fill()
          } else {
            ctx.fillStyle = `rgb(${BASE[0]},${BASE[1]},${BASE[2]})`
            ctx.fillRect(x - BASE_R, y - BASE_R, BASE_R * 2, BASE_R * 2)
          }
        }
      }
    }

    // Animate only while something is still moving, then stop
    const tick = () => {
      cur.x += (target.x - cur.x) * 0.18
      cur.y += (target.y - cur.y) * 0.18
      energy += (wantEnergy - energy) * 0.08
      draw()
      const settled =
        Math.abs(target.x - cur.x) < 0.3 && Math.abs(target.y - cur.y) < 0.3 && Math.abs(wantEnergy - energy) < 0.003
      frame = settled ? 0 : requestAnimationFrame(tick)
    }
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }

    const onMove = (e) => {
      if (energy < 0.01) {
        // Jump straight to the cursor when entering, instead of sliding in from off-screen
        cur.x = e.clientX
        cur.y = e.clientY
      }
      target.x = e.clientX
      target.y = e.clientY
      wantEnergy = 1
      kick()
    }
    const onLeave = () => {
      wantEnergy = 0
      kick()
    }
    const onScroll = () => {
      if (!frame) draw()
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    window.addEventListener('blur', onLeave)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onLeave)
      document.documentElement.classList.remove('has-dot-canvas')
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 -z-10" />
}
