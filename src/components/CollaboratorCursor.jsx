import { useEffect, useState } from 'react'

/**
 * A second, "live collaborator" cursor that wanders the hero like someone
 * editing the file in Figma. It moves between elements marked with
 * data-anchor="…" inside the container and leaves short chat messages.
 *
 * Decorative only: aria-hidden, no pointer events, hidden on small screens,
 * and it holds still with one message when reduced motion is on.
 */

const COLOR = '#2f6fdc'

// anchor: data-anchor name · dx/dy: offset from the anchor's centre (px) · say: chat message (optional)
const STEPS = [
  { anchor: 'hello', dx: -70, dy: 10, say: 'hey 👋 welcome in' },
  { anchor: 'dot', dx: 6, dy: 4, say: 'the red dot is my favourite part' },
  { anchor: 'tape-web', dx: 0, dy: 8 },
  { anchor: 'accent', dx: 40, dy: 14, say: 'this bit is the fun part' },
  { anchor: 'cta', dx: 10, dy: 6, say: 'go on, have a look →', click: true },
  { anchor: 'tape-ux', dx: 10, dy: 10 },
]

const MOVE_MS = 1500
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

export default function CollaboratorCursor({ containerRef }) {
  const [pos, setPos] = useState(null)
  const [message, setMessage] = useState(null)
  const [pressed, setPressed] = useState(false)
  // When true the next move jumps instead of gliding (first placement, after resize)
  const [instant, setInstant] = useState(true)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let cancelled = false
    let jump = true

    const locate = (step) => {
      const el = container.querySelector(`[data-anchor="${step.anchor}"]`)
      if (!el) return null
      const c = container.getBoundingClientRect()
      const r = el.getBoundingClientRect()
      return { x: r.left - c.left + r.width / 2 + step.dx, y: r.top - c.top + r.height / 2 + step.dy }
    }

    if (reduced) {
      setPos(locate(STEPS[0]))
      setMessage(STEPS[0].say)
      return
    }

    const run = async () => {
      // Wait for the hero entrance animation to finish before joining
      await sleep(2200)
      let i = 0
      while (!cancelled) {
        const step = STEPS[i % STEPS.length]
        const p = locate(step)
        if (p) {
          setMessage(null)
          setPos(p)
          await sleep(jump ? 50 : MOVE_MS)
          if (jump) {
            jump = false
            setInstant(false)
          }
          if (cancelled) return

          if (step.click) {
            setPressed(true)
            await sleep(160)
            setPressed(false)
          }
          if (step.say) {
            setMessage(step.say)
            await sleep(2600)
          } else {
            await sleep(700)
          }
        }
        i += 1
        // Don't animate while the tab is in the background
        while (!cancelled && document.hidden) await sleep(500)
      }
    }
    run()

    // Re-place on resize so it stays on its anchor
    const onResize = () => {
      jump = true
      setInstant(true)
    }
    window.addEventListener('resize', onResize)
    return () => {
      cancelled = true
      window.removeEventListener('resize', onResize)
    }
  }, [containerRef])

  if (!pos) return null

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
        transition: instant ? 'none' : `transform ${MOVE_MS}ms cubic-bezier(0.65, 0, 0.35, 1)`,
      }}
    >
      <div className={`origin-top-left transition-transform duration-150 ${pressed ? 'scale-85' : 'scale-100'}`}>
        <svg width="20" height="22" viewBox="0 0 20 22" className="drop-shadow-[0_1px_1.5px_rgb(0_0_0/0.25)]">
          <path
            d="M1.5 1.5 L1.5 18.5 L6.2 14.2 L9.3 20.6 L12.6 19.1 L9.6 12.8 L16 12.6 Z"
            fill={COLOR}
            stroke="white"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>

        {/* Name tag, which grows into a chat bubble when there's a message */}
        <div
          className="absolute left-4 top-5 overflow-hidden rounded-2xl rounded-tl-sm text-left text-white shadow-[0_2px_6px_rgb(0_0_0/0.18)] ring-1 ring-white/80 transition-all duration-300"
          style={{ background: COLOR }}
        >
          <span className="block whitespace-nowrap px-2.5 pt-1 text-xs font-semibold">
            Shamil
          </span>
          <span
            className={`block whitespace-nowrap px-2.5 text-sm transition-all duration-300 ${
              message ? 'max-h-8 pb-1.5 opacity-100' : 'max-h-0 pb-1 opacity-0'
            }`}
          >
            {message}
          </span>
        </div>
      </div>
    </div>
  )
}
