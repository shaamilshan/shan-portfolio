const toneBg = {
  sun: 'bg-sun-soft',
  mint: 'bg-mint-soft',
  blush: 'bg-blush-soft',
  sky: 'bg-sky-soft',
}

/**
 * Project preview inside a mini browser frame.
 * With no real screenshot it shows a clearly labelled empty slot — never a fake image.
 */
export default function ProjectVisual({ image, name, tone = 'sun', className = '' }) {
  return (
    <div className={`overflow-hidden rounded-md border border-ink/20 bg-paper ${className}`}>
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 border-b border-ink/15 bg-paper-dark/60 px-2.5 py-1.5">
        <span className="size-2 rounded-full bg-ink/15" />
        <span className="size-2 rounded-full bg-ink/15" />
        <span className="size-2 rounded-full bg-ink/15" />
      </div>

      {image ? (
        <img src={image} alt={`${name} screenshot`} loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
      ) : (
        <div
          className={`relative flex aspect-[16/10] w-full items-center justify-center ${toneBg[tone]}`}
          style={{
            backgroundImage:
              'repeating-linear-gradient(45deg, transparent 0 10px, rgb(31 31 31 / 0.05) 10px 11px)',
          }}
        >
          <span className="label-mono rounded-[3px] border border-dashed border-ink/40 bg-paper/80 px-2 py-1 text-[10px] text-ink-faint">
            Screenshot needed
          </span>
        </div>
      )}
    </div>
  )
}
