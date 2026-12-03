import { motion } from 'motion/react'
import { EASE, VIEWPORT } from './motion'

/**
 * "Design handoff" annotation pieces — the marks a designer leaves on a file:
 * tape, hand-drawn circles, measurement lines, swatches and component labels.
 * All decorative pieces are aria-hidden.
 */

const toneBg = {
  sun: 'bg-sun/70',
  mint: 'bg-mint/70',
  blush: 'bg-blush/70',
  sky: 'bg-sky/70',
}

/** Washi-tape strip with torn ends */
export function Tape({ tone = 'sun', rotate = -3, className = '' }) {
  return (
    <span
      aria-hidden
      style={{ transform: `rotate(${rotate}deg)`, clipPath: 'polygon(2% 0, 98% 6%, 100% 94%, 0 100%)' }}
      className={`pointer-events-none block h-5 w-20 ${toneBg[tone]} ${className}`}
    />
  )
}

/** Strip of washi tape with handwritten text on it */
export function TapeLabel({ children, tone = 'sun', rotate = -3, className = '', ...rest }) {
  return (
    <span
      style={{
        '--r': `${rotate}deg`,
        transform: `rotate(${rotate}deg)`,
        clipPath: 'polygon(1% 4%, 99% 0, 100% 96%, 0 100%)',
      }}
      {...rest}
      className={`font-hand inline-block px-4 py-0.5 text-xl leading-snug text-ink transition-transform duration-300 hover:[animation:wiggle_0.5s_ease-in-out] ${toneBg[tone]} ${className}`}
    >
      {children}
    </span>
  )
}

/** Wraps text in a loose hand-drawn ellipse */
export function HandCircle({ children, color = 'var(--color-spec)', className = '' }) {
  return (
    <span className={`relative inline-block ${className}`}>
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden
        viewBox="0 0 200 80"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-[8%] -inset-y-[22%] h-[144%] w-[116%] overflow-visible"
      >
        <path
          d="M12 44C8 22 60 8 110 9c50 1 84 14 82 34-2 22-52 31-100 30C44 72 10 62 14 40 17 26 40 15 70 12"
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  )
}

/** Hand-drawn underline swoosh */
export function Squiggle({ color = 'var(--color-spec)', className = '' }) {
  return (
    <svg aria-hidden viewBox="0 0 200 12" preserveAspectRatio="none" className={`pointer-events-none ${className}`}>
      <path
        d="M2 8c20-5 38-5 56 0s36 5 54 0 38-5 56 0 22 3 30 1"
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

/** Redline measurement: |←— 24px —→| */
export function Measure({ label, className = '' }) {
  return (
    <span aria-hidden className={`pointer-events-none flex items-center gap-1 text-spec ${className}`}>
      <span className="h-2.5 w-px bg-spec" />
      <span className="h-px flex-1 bg-spec" />
      <span className="label-mono shrink-0 px-0.5 text-[9px] tracking-wider">{label}</span>
      <span className="h-px flex-1 bg-spec" />
      <span className="h-2.5 w-px bg-spec" />
    </span>
  )
}

/** Vertical version of Measure */
export function MeasureV({ label, className = '' }) {
  return (
    <span aria-hidden className={`pointer-events-none flex flex-col items-center gap-1 text-spec ${className}`}>
      <span className="h-px w-2.5 bg-spec" />
      <span className="w-px flex-1 bg-spec" />
      <span className="label-mono shrink-0 py-0.5 text-[9px] tracking-wider [writing-mode:vertical-rl]">{label}</span>
      <span className="w-px flex-1 bg-spec" />
      <span className="h-px w-2.5 bg-spec" />
    </span>
  )
}

/** Colour swatch chip with hex code */
export function Swatch({ color, hex, className = '' }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-paper py-0.5 pl-0.5 pr-2 shadow-paper ${className}`}
    >
      <span className="size-4 rounded-full border border-ink/20" style={{ background: color }} />
      <span className="label-mono text-[9px] text-ink-soft">{hex}</span>
    </span>
  )
}

/** Component label in redline ink: <Hero /> */
export function ComponentTag({ name, className = '' }) {
  return (
    <span
      aria-hidden
      className={`label-mono pointer-events-none inline-block rounded-[3px] bg-spec px-1.5 py-0.5 text-[9px] normal-case tracking-normal text-white ${className}`}
    >
      {`<${name} />`}
    </span>
  )
}

/**
 * Section heading used across the site:
 *   01 — handwritten note
 *   Big title with an *accent* word
 */
const fade = (delay, offset = 20, axis = 'y') => ({
  hidden: { opacity: 0, [axis]: offset },
  show: { opacity: 1, [axis]: 0, transition: { duration: 0.75, delay, ease: EASE } },
})

export function SectionHeading({ index, note, title, accent, id, className = '', size = 'lg' }) {
  const sizes = {
    lg: 'text-6xl sm:text-7xl md:text-8xl',
    md: 'text-5xl sm:text-6xl md:text-7xl',
  }
  // Animates in when scrolled to: the note line draws out, then the title rises and the accent word follows
  return (
    <motion.div className={className} initial="hidden" whileInView="show" viewport={VIEWPORT}>
      <p className="flex items-center gap-3">
        {index && (
          <motion.span className="label-mono text-ink" variants={fade(0)}>
            {index}
          </motion.span>
        )}
        {index && (
          <motion.span
            aria-hidden
            className="h-px w-8 origin-left bg-ink"
            variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.5, delay: 0.1, ease: EASE } } }}
          />
        )}
        {note && (
          <motion.span className="font-hand text-2xl leading-none text-ink-soft" variants={fade(0.2, -10, 'x')}>
            {note}
          </motion.span>
        )}
      </p>
      <h2 id={id} className={`headline mt-3 ${sizes[size]}`}>
        <motion.span className="inline-block" variants={fade(0.15, 40)}>
          {title}
        </motion.span>
        {accent && (
          <>
            {' '}
            <motion.span className="accent inline-block" variants={fade(0.35, 40)}>
              {accent}
            </motion.span>
          </>
        )}
      </h2>
    </motion.div>
  )
}
