import { useRef } from 'react'
import { Squiggle, TapeLabel } from './ui/Annotations'
import CollaboratorCursor from './CollaboratorCursor'

export default function Hero() {
  const sectionRef = useRef(null)

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col items-center justify-center px-5 pb-20 pt-10 text-center sm:px-8"
    >
      <div className="relative">
        {/* Tape labels around the name — desktop only, so nothing overlaps on small screens */}
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
          <TapeLabel tone="mint" rotate={-8} className="pointer-events-auto absolute -left-24 top-2" data-anchor="tape-ux">
            UI/UX design
          </TapeLabel>
          <TapeLabel tone="blush" rotate={6} className="pointer-events-auto absolute -right-20 top-6" data-anchor="tape-web">
            web design
          </TapeLabel>
          <TapeLabel tone="sky" rotate={-4} className="pointer-events-auto absolute -bottom-4 -right-28">
            {'</>'} frontend
          </TapeLabel>
        </div>

        <p className="font-hand -rotate-3 text-3xl text-ink-soft" data-anchor="hello">
          hi, I'm
        </p>
        <h1 className="headline mt-1 text-[6rem] sm:text-[9rem] md:text-[11.5rem]">
          Shamil
          <span className="text-spec" data-anchor="dot">
            .
          </span>
        </h1>
      </div>

      <h2 className="mt-10 max-w-2xl text-balance text-3xl font-semibold leading-[1.15] tracking-[-0.03em] sm:text-4xl">
        I design digital experiences and{' '}
        <span className="relative inline-block whitespace-nowrap">
          <span className="accent text-[1.12em]" data-anchor="accent">
            bring them to life.
          </span>
          <Squiggle className="absolute -bottom-2 left-0 h-3 w-full" />
        </span>
      </h2>

      <p className="mt-7 max-w-md text-pretty text-lg leading-relaxed text-ink-soft">
        A UI/UX and web designer who also builds what I design, with code.
      </p>

      {/* Mobile-only labels (replace the floating ones) */}
      <div aria-hidden className="mt-7 flex flex-wrap justify-center gap-2 md:hidden">
        <TapeLabel tone="mint" rotate={-3}>UI/UX</TapeLabel>
        <TapeLabel tone="blush" rotate={2}>web design</TapeLabel>
        <TapeLabel tone="sky" rotate={-2}>frontend</TapeLabel>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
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
      </div>

      {/* Figma-style collaborator wandering the hero */}
      <CollaboratorCursor containerRef={sectionRef} />
    </section>
  )
}
