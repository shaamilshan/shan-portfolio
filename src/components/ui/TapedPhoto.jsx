/**
 * Polaroid-style photo held on with a strip of tape.
 * With no `src`, shows a labelled empty frame instead of a stock image.
 */
export default function TapedPhoto({ src, alt = '', caption, rotate = -3, placeholder = 'Photo', position = 'center', className = '' }) {
  return (
    <figure
      style={{ '--r': `${rotate}deg`, transform: `rotate(${rotate}deg)` }}
      className={`relative w-full bg-white p-2.5 pb-3 shadow-paper ring-1 ring-ink/10 transition-transform duration-300 hover:[animation:float_1.6s_ease-in-out_infinite] ${className}`}
    >
      {/* Tape */}
      <span
        aria-hidden
        className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-2 bg-sun-soft/80 ring-1 ring-ink/5"
        style={{ clipPath: 'polygon(3% 0, 97% 4%, 100% 100%, 0 96%)' }}
      />

      {src ? (
        <img src={src} alt={alt} loading="lazy" style={{ objectPosition: position }} className="aspect-[4/5] w-full object-cover" />
      ) : (
        <div
          className="flex aspect-[4/5] w-full items-center justify-center bg-paper-dark"
          style={{
            backgroundImage: 'repeating-linear-gradient(45deg, transparent 0 10px, rgb(31 31 31 / 0.05) 10px 11px)',
          }}
        >
          <span className="label-mono rounded-[3px] border border-dashed border-ink/40 bg-paper/80 px-2 py-1 text-[10px] text-ink-faint">
            {placeholder}
          </span>
        </div>
      )}

      {caption && <figcaption className="font-hand mt-2 text-center text-xl text-ink-soft">{caption}</figcaption>}
    </figure>
  )
}
