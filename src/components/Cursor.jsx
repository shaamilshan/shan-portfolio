import { useEffect, useRef, useState } from 'react'

/**
 * Figma-style multiplayer cursor: a coloured arrow with a name-tag pill.
 * The tag says "You", and switches to a hint over clickable things —
 * set `data-cursor="View case study"` on any element to customise it.
 * Only on devices with a real mouse; touch keeps the native behaviour.
 */
export default function Cursor() {
  const ref = useRef(null)
  const [enabled, setEnabled] = useState(false)
  const [label, setLabel] = useState('You')
  const [pressed, setPressed] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const sync = () => setEnabled(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const root = document.documentElement
    root.classList.add('has-custom-cursor')

    const onMove = (e) => {
      // Position straight from the event — no lag, just like a real cursor
      if (ref.current) ref.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
      setVisible(true)
    }
    const onOver = (e) => {
      const el = e.target instanceof Element ? e.target : null
      const custom = el?.closest('[data-cursor]')
      if (custom) return setLabel(custom.getAttribute('data-cursor'))
      const interactive = el?.closest('a, button, [role="button"]')
      if (interactive) {
        const href = interactive.getAttribute('href') || ''
        if (href.startsWith('mailto:')) return setLabel('Say hi 👋')
        if (interactive.target === '_blank') return setLabel('Open ↗')
        return setLabel('Click')
      }
      setLabel('You')
    }
    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)
    const onLeave = () => setVisible(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerover', onOver, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    root.addEventListener('pointerleave', onLeave)
    window.addEventListener('blur', onLeave)

    return () => {
      root.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      root.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onLeave)
    }
  }, [enabled])

  if (!enabled) return null

  const isHint = label !== 'You'

  return (
    <div
      ref={ref}
      aria-hidden
      className={`pointer-events-none fixed left-0 top-0 z-[100] transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className={`origin-top-left transition-transform duration-150 ${pressed ? 'scale-90' : 'scale-100'}`}>
        {/* Arrow — tip sits exactly on the pointer position */}
        <svg width="20" height="22" viewBox="0 0 20 22" className="drop-shadow-[0_1px_1.5px_rgb(0_0_0/0.25)]">
          <path
            d="M1.5 1.5 L1.5 18.5 L6.2 14.2 L9.3 20.6 L12.6 19.1 L9.6 12.8 L16 12.6 Z"
            fill="var(--color-spec)"
            stroke="white"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>

        {/* Name tag */}
        <span
          className={`absolute left-4 top-5 whitespace-nowrap rounded-full rounded-tl-sm px-2.5 py-1 text-xs font-semibold text-white shadow-[0_1px_3px_rgb(0_0_0/0.2)] ring-1 ring-white/80 transition-colors duration-200 ${
            isHint ? 'bg-ink' : 'bg-spec'
          }`}
        >
          {label}
        </span>
      </div>
    </div>
  )
}
