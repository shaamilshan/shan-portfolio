import { useRef } from 'react'
import { motion } from 'motion/react'
import { Squiggle, TapeLabel } from './ui/Annotations'
import { EASE } from './ui/motion'
import CollaboratorCursor from './CollaboratorCursor'

const NAME = 'Shamil'

// Entrance timeline (seconds after load)
const T = { hello: 0.1, name: 0.25, dot: 0.25 + NAME.length * 0.06 + 0.15, headline: 0.9, squiggle: 1.35, intro: 1.1, tapes: 1.2, cta: 1.3 }

const rise = (delay, y = 24) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
})

/** Tape label that "sticks" onto the page with a little overshoot */
function StuckTape({ className, delay, children, ...props }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.6, y: -12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 380, damping: 16, delay }}
    >
      <TapeLabel {...props}>{children}</TapeLabel>
    </motion.div>
  )
}

export default function Hero() {
  const sectionRef = useRef(null)

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col items-center justify-center px-5 pb-20 pt-10 text-center sm:px-8"
    >
      <div className="relative">
        {/* Tape labels around the name (desktop only, so nothing overlaps on small screens) */}
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
          <StuckTape className="pointer-events-auto absolute -left-24 top-2" delay={T.tapes} tone="mint" rotate={-8} data-anchor="tape-ux">
            UI/UX design
          </StuckTape>
          <StuckTape className="pointer-events-auto absolute -right-20 top-6" delay={T.tapes + 0.12} tone="blush" rotate={6} data-anchor="tape-web">
            web design
          </StuckTape>
          <StuckTape className="pointer-events-auto absolute -bottom-4 -right-28" delay={T.tapes + 0.24} tone="sky" rotate={-4}>
            {'</>'} frontend
          </StuckTape>
        </div>

        <motion.p className="font-hand -rotate-3 text-3xl text-ink-soft" data-anchor="hello" {...rise(T.hello, 12)}>
          hi, I'm
        </motion.p>

        {/* Letters rise one after another, then the red dot pops in */}
        <h1 aria-label="Shamil" className="headline mt-1 text-[6rem] sm:text-[9rem] md:text-[11.5rem]">
          {NAME.split('').map((ch, i) => (
            <motion.span
              key={i}
              aria-hidden
              className="inline-block"
              initial={{ opacity: 0, y: '0.35em' }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: T.name + i * 0.06, ease: EASE }}
            >
              {ch}
            </motion.span>
          ))}
          <motion.span
            aria-hidden
            className="inline-block text-spec"
            data-anchor="dot"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 14, delay: T.dot }}
          >
            .
          </motion.span>
        </h1>
      </div>

      <motion.h2
        className="mt-10 max-w-2xl text-balance text-3xl font-semibold leading-[1.15] tracking-[-0.03em] sm:text-4xl"
        {...rise(T.headline)}
      >
        I design digital experiences and{' '}
        <span className="relative inline-block whitespace-nowrap">
          <span className="accent text-[1.12em]" data-anchor="accent">
            bring them to life.
          </span>
          {/* Hand-drawn underline "draws" itself left to right */}
          <motion.span
            aria-hidden
            className="absolute -bottom-2 left-0 block h-3 w-full"
            initial={{ clipPath: 'inset(0 100% 0 0)' }}
            animate={{ clipPath: 'inset(0 0% 0 0)' }}
            transition={{ duration: 0.9, delay: T.squiggle, ease: [0.65, 0, 0.35, 1] }}
          >
            <Squiggle className="h-3 w-full" />
          </motion.span>
        </span>
      </motion.h2>

      <motion.p className="mt-7 max-w-md text-pretty text-lg leading-relaxed text-ink-soft" {...rise(T.intro, 16)}>
        A UI/UX and web designer who also builds what I design, with code.
      </motion.p>

      {/* Mobile-only labels (replace the floating ones) */}
      <div aria-hidden className="mt-7 flex flex-wrap justify-center gap-2 md:hidden">
        <StuckTape delay={T.tapes} tone="mint" rotate={-3}>UI/UX</StuckTape>
        <StuckTape delay={T.tapes + 0.1} tone="blush" rotate={2}>web design</StuckTape>
        <StuckTape delay={T.tapes + 0.2} tone="sky" rotate={-2}>frontend</StuckTape>
      </div>

      <motion.div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-4" {...rise(T.cta, 16)}>
        <a
          href="#work"
          data-cursor="Scroll down ↓"
          data-anchor="cta"
          className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-semibold text-paper transition-transform hover:-translate-y-0.5"
        >
          Explore selected work
          <span aria-hidden className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </a>
        <a
          href="#contact"
          className="font-semibold underline decoration-spec/50 decoration-2 underline-offset-4 transition-colors hover:decoration-spec"
        >
          or say hello
        </a>
      </motion.div>

      {/* Figma-style collaborator wandering the hero */}
      <CollaboratorCursor containerRef={sectionRef} />
    </section>
  )
}
