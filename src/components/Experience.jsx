import { experience, education } from '../data/experience'
import { TBD, DraftText } from './ui/Placeholder'
import { motion } from 'motion/react'
import { SectionHeading, Tape } from './ui/Annotations'
import { Reveal } from './ui/Reveal'
import { EASE, VIEWPORT } from './ui/motion'

const toneDot = { sun: 'bg-sun', mint: 'bg-mint', blush: 'bg-blush', sky: 'bg-sky' }
const toneSoft = { sun: 'bg-sun-soft', mint: 'bg-mint-soft', blush: 'bg-blush-soft', sky: 'bg-sky-soft' }

function DateRange({ start, end }) {
  return (
    <span className="label-mono inline-flex flex-wrap items-center gap-1.5 text-ink-soft">
      {start ?? <TBD>Start date</TBD>}
      <span aria-hidden>–</span>
      <span className="sr-only">to</span>
      {end ?? <TBD>End date</TBD>}
    </span>
  )
}

function TimelineItem({ item, index }) {
  return (
    <Reveal as="li" x={24} y={0} delay={0.15 + index * 0.12} className="relative pb-14 pl-8 last:pb-0 sm:pl-12">
      {/* Dot on the line: pops in as the entry arrives */}
      <motion.span
        aria-hidden
        className={`absolute -left-[9px] top-1 size-4 rounded-full border-2 border-paper ring-1 ring-ink/30 ${toneDot[item.tone]}`}
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={VIEWPORT}
        transition={{ type: 'spring', stiffness: 420, damping: 15, delay: 0.25 + index * 0.12 }}
      >
        {item.current && (
          <span className={`absolute inset-0 animate-ping rounded-full opacity-60 motion-reduce:hidden ${toneDot[item.tone]}`} />
        )}
      </motion.span>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <DateRange start={item.start} end={item.end} />
        {item.current ? (
          <span className="label-mono rounded-full bg-mint-soft px-2 py-0.5 text-[10px] text-ink">● Now</span>
        ) : (
          <span className="label-mono rounded-full bg-paper-dark px-2 py-0.5 text-[10px] text-ink-soft">✓ Completed</span>
        )}
      </div>

      <h3 className="headline mt-3 text-3xl sm:text-4xl">{item.role}</h3>
      <p className="accent mt-1 text-2xl text-ink-soft">{item.org === 'Freelance' ? 'Freelance' : `at ${item.org}`}</p>

      <p className="mt-4 max-w-xl text-pretty text-lg leading-relaxed text-ink-soft">
        <DraftText text={item.summary} />
      </p>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {item.tags.map((t) => (
          <li key={t} className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${toneSoft[item.tone]}`}>
            {t}
          </li>
        ))}
      </ul>
    </Reveal>
  )
}

function EducationCard({ item, index }) {
  return (
    <Reveal
      as="li"
      y={36}
      scale={0.95}
      delay={index * 0.12}
      style={{ '--r': `${index % 2 ? 1.5 : -1.5}deg` }}
      className="relative rotate-(--r) rounded-lg bg-[#fffdf8] p-5 shadow-paper ring-1 ring-ink/10 transition-[rotate] duration-300 hover:rotate-0"
    >
      <Tape tone={item.tone} rotate={index % 2 ? 5 : -5} className="absolute -top-2.5 left-1/2 w-16 -translate-x-1/2" />
      <div className="flex items-center justify-between gap-3">
        <span className={`label-mono rounded-full px-2 py-0.5 text-[10px] ${toneSoft[item.tone]}`}>{item.status}</span>
        <span className="label-mono text-ink-faint">{item.years ?? <TBD>Years</TBD>}</span>
      </div>
      <h4 className="headline mt-4 text-2xl">{item.degree}</h4>
      <p className="accent mt-1 text-lg leading-snug text-ink-soft">{item.institution ?? <TBD>College</TBD>}</p>
      {item.university && <p className="label-mono mt-3 text-[10px] text-ink-faint">{item.university}</p>}
    </Reveal>
  )
}

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
      <div className="grid gap-12 md:grid-cols-12 md:gap-10">
        {/* Heading — sticks while the timeline scrolls on desktop */}
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <SectionHeading
              id="experience-title"
              note="where I've been"
              title="Experience"
              size="md"
              className="[&_h2]:text-[3.25rem] sm:[&_h2]:text-6xl md:[&_h2]:text-[4.25rem]"
            />
            <Reveal as="p" delay={0.3} y={16} className="mt-6 max-w-xs text-pretty text-ink-soft">
              Building a small company, learning full-stack development, and studying computer science along the way.
            </Reveal>
          </div>
        </div>

        <div className="md:col-span-8 md:pt-6">
          <p className="label-mono mb-6 ml-2 flex items-center gap-2 text-ink-faint">
            <span aria-hidden>↓</span> Most recent first
          </p>
          <ol className="relative ml-2">
            {/* The dashed timeline line draws itself downward */}
            <motion.span
              aria-hidden
              className="absolute inset-y-0 left-0 w-0 origin-top border-l border-dashed border-ink/40"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={VIEWPORT}
              transition={{ duration: 1.4, ease: EASE }}
            />
            {experience.map((item, i) => (
              <TimelineItem key={item.org} item={item} index={i} />
            ))}
          </ol>

          {/* Education */}
          <div className="mt-20">
            <Reveal className="mb-8 flex items-center gap-3" y={12}>
              <h3 className="font-hand text-2xl text-ink-soft">and in class…</h3>
              <span aria-hidden className="h-px flex-1 bg-ink/15" />
            </Reveal>
            <ul className="grid gap-8 sm:grid-cols-2 sm:gap-6">
              {education.map((item, i) => (
                <EducationCard key={item.degree} item={item} index={i} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
