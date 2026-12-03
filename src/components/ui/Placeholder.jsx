/**
 * Visible markers for content that still needs verifying.
 * Easy to spot while building, impossible to miss before launch.
 */

export function TBD({ children = 'TBD' }) {
  return (
    <span className="label-mono inline-block rounded-[3px] border border-dashed border-blush bg-blush-soft/60 px-1.5 py-0.5 text-[10px] text-ink-soft">
      {children}
    </span>
  )
}

/** Renders text, styling any [bracketed draft notes] as placeholder markers. */
export function DraftText({ text }) {
  const parts = text.split(/(\[[^\]]+\])/g)
  return parts.map((part, i) =>
    part.startsWith('[') ? (
      <span key={i} className="rounded-[2px] bg-blush-soft/70 px-1 text-[0.85em] italic text-ink-faint">
        {part}
      </span>
    ) : (
      part
    ),
  )
}
