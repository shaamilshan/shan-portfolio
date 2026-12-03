import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import ProjectVisual from './ui/ProjectVisual'
import { TBD, DraftText } from './ui/Placeholder'
import { SectionHeading, Tape } from './ui/Annotations'
import { Reveal } from './ui/Reveal'

const toneSoft = { sun: 'bg-sun-soft', mint: 'bg-mint-soft', blush: 'bg-blush-soft', sky: 'bg-sky-soft' }
const pad = (n) => String(n).padStart(2, '0')

function ProjectLinks({ project }) {
  if (!project.caseStudy && !project.link) {
    return <span className="label-mono text-ink-faint">Case study coming soon</span>
  }
  return (
    <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
      {project.caseStudy && (
        <Link
          to={`/work/${project.slug}`}
          data-cursor="Open case study"
          className="group/link inline-flex min-h-10 items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-paper transition-transform hover:-translate-y-0.5"
        >
          Read case study
          <span aria-hidden className="transition-transform group-hover/link:translate-x-0.5">
            →
          </span>
        </Link>
      )}
      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-sm font-semibold underline decoration-ink/30 decoration-2 underline-offset-4 hover:decoration-ink"
        >
          Visit site <span aria-hidden>↗</span>
        </a>
      )}
    </span>
  )
}

function Tags({ tags, tone }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tags.map((t) => (
        <li key={t} className={`rounded-full px-2.5 py-0.5 text-xs font-medium text-ink ${toneSoft[tone]}`}>
          {t}
        </li>
      ))}
    </ul>
  )
}

/** Spec-sheet row with a dotted leader: ROLE ········ value */
function SpecRow({ label, children }) {
  return (
    <div className="flex items-baseline gap-2 text-sm">
      <dt className="label-mono shrink-0 text-ink-faint">{label}</dt>
      <span aria-hidden className="mb-1 min-w-4 flex-1 border-b border-dotted border-ink/30" />
      <dd className="text-right font-medium">{children}</dd>
    </div>
  )
}

/**
 * Case study as a wide taped index card. `flip` puts the screenshot on the right,
 * so a stack of cards alternates left / right like pages in a portfolio.
 */
function CaseStudyCard({ project, index, flip }) {
  const tones = ['sun', 'sky', 'blush', 'mint']
  return (
    <article
      className={`group relative rounded-lg bg-[#fffdf8] p-4 shadow-paper ring-1 ring-ink/10 transition-transform duration-300 hover:-translate-y-1 sm:p-6 md:grid md:items-center md:gap-10 md:p-8 md:hover:rotate-0 ${
        flip ? 'md:grid-cols-[1fr_1.2fr] md:rotate-[0.5deg]' : 'md:grid-cols-[1.2fr_1fr] md:-rotate-[0.5deg]'
      }`}
    >
      <Tape
        tone={tones[index % tones.length]}
        rotate={flip ? 5 : -5}
        className={`absolute -top-2.5 w-24 ${flip ? 'right-10' : 'left-10'}`}
      />

      {/* Screenshot — opens the case study */}
      <Link
        to={`/work/${project.slug}`}
        data-cursor="Open case study"
        aria-label={`${project.name} case study`}
        className={`mt-6 block md:mt-0 ${flip ? 'md:order-2' : ''}`}
      >
        <ProjectVisual
          image={project.image}
          name={project.name}
          tone={project.tone}
          className="transition-transform duration-500 group-hover:scale-[1.015] motion-reduce:group-hover:scale-100"
        />
      </Link>

      <div className={flip ? 'md:order-1' : ''}>
        <p className="mt-6 flex items-center gap-3 md:mt-0">
          <span className="accent text-3xl leading-none text-spec">{pad(index + 1)}</span>
          <span aria-hidden className="h-px w-8 bg-ink/30" />
          <span className="label-mono text-ink-faint">{project.caseStudy.type ?? 'Case study'}</span>
        </p>
        <h3 className="headline mt-4 text-4xl sm:text-5xl md:text-6xl">{project.name}</h3>
        <p className="mt-3 text-pretty text-lg leading-relaxed text-ink-soft">
          <DraftText text={project.summary} />
        </p>

        <dl className="mt-5 space-y-1.5">
          <SpecRow label="Role">{project.role ?? <TBD>Your role</TBD>}</SpecRow>
          <SpecRow label="Year">{project.year ?? <TBD>Year</TBD>}</SpecRow>
        </dl>

        <div className="mt-6 space-y-4">
          <Tags tags={project.tags} tone={project.tone} />
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  )
}

/** Compact project as an editorial list row */
function ProjectRow({ project, index, delay = 0 }) {
  return (
    <Reveal as="li" delay={delay} className="group border-t border-dashed border-ink/30 last:border-b">
      <article className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-4 py-8 md:grid-cols-[4rem_1fr_13rem] md:items-start md:gap-x-10">
        <span className="accent pt-1 text-3xl leading-none text-ink-faint transition-colors group-hover:text-spec">
          {pad(index + 1)}
        </span>

        <div className="min-w-0">
          <h3 className="headline text-3xl transition-transform duration-300 group-hover:translate-x-1 sm:text-4xl">
            {project.name}
          </h3>
          <p className="mt-3 max-w-xl text-pretty leading-relaxed text-ink-soft">
            <DraftText text={project.summary} />
          </p>
          <dl className="mt-4 max-w-sm space-y-1.5">
            <SpecRow label="Role">{project.role ?? <TBD>Your role</TBD>}</SpecRow>
            <SpecRow label="Year">{project.year ?? <TBD>Year</TBD>}</SpecRow>
          </dl>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Tags tags={project.tags} tone={project.tone} />
            <ProjectLinks project={project} />
          </div>
        </div>

        <ProjectVisual
          image={project.image}
          name={project.name}
          tone={project.tone}
          className="col-span-2 shadow-paper transition-transform duration-300 md:col-span-1 md:group-hover:-rotate-2 motion-reduce:md:group-hover:rotate-0"
        />
      </article>
    </Reveal>
  )
}

export default function SelectedWork() {
  // Projects with a case study get the big treatment; everything else goes in the sketchbook list
  const caseStudies = projects.filter((p) => p.caseStudy)
  const rest = projects.filter((p) => !p.caseStudy)

  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading id="work-title" index="01" note="things I've worked on" title="Selected" accent="work" />
        <Reveal as="p" delay={0.3} y={16} className="max-w-xs text-pretty text-ink-soft md:pb-3 md:text-right">
          A few products and websites, from first idea to working interface.
        </Reveal>
      </div>

      {/* Case studies — stacked wide cards, alternating sides */}
      {caseStudies.length > 0 && (
        <div className="mt-16">
          <Reveal className="mb-10 flex items-center gap-3" y={12}>
            <h3 className="font-hand text-2xl text-ink-soft">case studies</h3>
            <span className="label-mono rounded-full bg-sun-soft px-2 py-0.5 text-[10px]">{pad(caseStudies.length)}</span>
            <span aria-hidden className="h-px flex-1 bg-ink/15" />
          </Reveal>
          <div className="space-y-14 md:space-y-16">
            {caseStudies.map((p, i) => (
              <Reveal key={p.slug} x={i % 2 === 1 ? 60 : -60} y={20} duration={0.9}>
                <CaseStudyCard project={p} index={i} flip={i % 2 === 1} />
              </Reveal>
            ))}
          </div>
        </div>
      )}

      {/* More work — compact rows */}
      {rest.length > 0 && (
        <div className="mt-24">
          <Reveal className="mb-2 flex items-center gap-3" y={12}>
            <h3 className="font-hand text-2xl text-ink-soft">more from the sketchbook</h3>
            <span aria-hidden className="h-px flex-1 bg-ink/15" />
          </Reveal>
          <ol>
            {rest.map((p, i) => (
              <ProjectRow key={p.slug} project={p} index={caseStudies.length + i} delay={i * 0.08} />
            ))}
          </ol>
        </div>
      )}
    </section>
  )
}
