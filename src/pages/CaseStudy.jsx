import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projects'
import ProjectVisual from '../components/ui/ProjectVisual'
import { TBD, DraftText } from '../components/ui/Placeholder'
import { Tape } from '../components/ui/Annotations'
import { Reveal, Stagger, StaggerItem } from '../components/ui/Reveal'
import NotFound from './NotFound'

const toneSoft = { sun: 'bg-sun-soft', mint: 'bg-mint-soft', blush: 'bg-blush-soft', sky: 'bg-sky-soft' }
const pad = (n) => String(n).padStart(2, '0')

/** Coloured note block for the header meta (role, year…) */
const popIn = {
  hidden: { opacity: 0, y: 16, scale: 0.9 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 320, damping: 20 } },
}

function MetaNote({ label, children, tone, rotate }) {
  return (
    <StaggerItem
      variants={popIn}
      style={{ '--r': `${rotate}deg` }}
      className={`rotate-(--r) rounded-md px-3.5 py-3 shadow-paper ring-1 ring-ink/10 ${toneSoft[tone]}`}
    >
      <dt className="label-mono text-[10px] text-ink-soft">{label}</dt>
      <dd className="mt-1 text-sm font-semibold leading-snug">{children}</dd>
    </StaggerItem>
  )
}

/** Numbered editorial section: label column on the left, content on the right */
function Section({ n, title, children }) {
  return (
    <Reveal as="section" y={40} className="grid gap-4 border-t border-dashed border-ink/30 py-10 md:grid-cols-12 md:gap-10 md:py-14">
      <div className="md:col-span-4">
        <p className="accent text-2xl leading-none text-spec">{pad(n)}</p>
        <h2 className="headline mt-2 text-3xl sm:text-4xl">{title}</h2>
      </div>
      {/* Top padding = number height + gap, so content starts level with the heading, not the number */}
      <div className="md:col-span-8 md:pt-[2.1rem]">{children}</div>
    </Reveal>
  )
}

function Prose({ text }) {
  return (
    <p className="max-w-2xl text-pretty text-lg leading-relaxed text-ink-soft">
      <DraftText text={text} />
    </p>
  )
}

/** Phone-shaped frame for mobile screenshots */
function PhoneFrame({ src, alt }) {
  return (
    <div className="mx-auto w-full max-w-[13.5rem] rounded-[2.2rem] bg-ink p-2 shadow-paper">
      <div className="relative overflow-hidden rounded-[1.7rem] bg-paper">
        <span aria-hidden className="absolute left-1/2 top-2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-ink" />
        <img src={src} alt={alt} loading="lazy" className="aspect-[390/844] w-full object-cover object-top" />
      </div>
    </div>
  )
}

/**
 * Screenshot grid. Images with `src: null` show a labelled empty slot;
 * `mobile: true` shows the image in a phone frame instead of a browser window.
 */
function Gallery({ images, name, tone }) {
  return (
    <div className={`grid items-start gap-x-6 gap-y-8 ${images.length > 1 ? 'sm:grid-cols-2' : ''}`}>
      {images.map((img, i) => (
        <Reveal
          as="figure"
          key={img.src ?? `${img.caption}-${i}`}
          delay={(i % 2) * 0.12}
          y={32}
          className={img.mobile ? 'text-center sm:col-span-2' : ''}
        >
          {img.mobile && img.src ? (
            <PhoneFrame src={img.src} alt={`${img.caption ?? name}, mobile screenshot`} />
          ) : (
            <ProjectVisual image={img.src} name={img.caption ?? name} tone={tone} className="shadow-paper" />
          )}
          {img.caption && <figcaption className="font-hand mt-2 text-lg text-ink-soft">{img.caption}</figcaption>}
        </Reveal>
      ))}
    </div>
  )
}

/**
 * Renders one content block. A block is either a plain string (paragraph) or:
 *   { lead }            large serif-italic opening line
 *   { subheading }      small heading inside a section
 *   { list: [] }        bullet list
 *   { items: [{title, text}] }  numbered feature cards
 *   { note }            highlighted callout
 *   { stat: {value, label} }    big number
 *   { gallery: [{src, caption}] }  screenshots
 *   { chips: [] }       pill tags
 */
function Block({ block, project }) {
  if (typeof block === 'string') return <Prose text={block} />

  if (block.lead)
    return (
      <p className="accent max-w-2xl text-pretty text-2xl leading-snug sm:text-3xl">
        <DraftText text={block.lead} />
      </p>
    )

  if (block.subheading) return <h3 className="headline pt-4 text-2xl">{block.subheading}</h3>

  if (block.list)
    return (
      <ul className="max-w-2xl space-y-2.5">
        {block.list.map((item) => (
          <li key={item} className="flex gap-3 text-lg leading-relaxed text-ink-soft">
            <span aria-hidden className="mt-3 size-1.5 shrink-0 rounded-full bg-spec" />
            <span>
              <DraftText text={item} />
            </span>
          </li>
        ))}
      </ul>
    )

  if (block.items)
    return (
      <Stagger as="ol" gap={0.08} className="grid gap-4 sm:grid-cols-2">
        {block.items.map((item, i) => (
          <StaggerItem as="li" key={item.title} className="rounded-lg bg-[#fffdf8] p-5 shadow-paper ring-1 ring-ink/10">
            <span className="accent text-xl text-spec">{pad(i + 1)}</span>
            <h4 className="mt-1 text-lg font-bold leading-snug">{item.title}</h4>
            <p className="mt-2 text-pretty leading-relaxed text-ink-soft">
              <DraftText text={item.text} />
            </p>
          </StaggerItem>
        ))}
      </Stagger>
    )

  if (block.note)
    return (
      <p className={`max-w-2xl rounded-lg border-l-4 border-ink px-5 py-4 text-pretty leading-relaxed ${toneSoft[project.tone]}`}>
        <DraftText text={block.note} />
      </p>
    )

  if (block.stat)
    return (
      <div className="flex flex-wrap items-end gap-x-5 gap-y-2">
        <span className="headline text-7xl sm:text-8xl">{block.stat.value}</span>
        <span className="max-w-xs pb-2 text-lg leading-snug text-ink-soft">
          <DraftText text={block.stat.label} />
        </span>
      </div>
    )

  if (block.gallery) return <Gallery images={block.gallery} name={project.name} tone={project.tone} />

  if (block.chips)
    return (
      <ul className="flex flex-wrap gap-1.5">
        {block.chips.map((t) => (
          <li key={t} className={`rounded-full px-3 py-1 text-sm font-medium ${toneSoft[project.tone]}`}>
            {t}
          </li>
        ))}
      </ul>
    )

  // A row of phone screenshots side by side
  if (block.phones)
    return (
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3">
        {block.phones.map((p, i) => (
          <Reveal as="figure" key={p.src} delay={i * 0.12} y={40} className="text-center">
            <PhoneFrame src={p.src} alt={`${p.caption}, mobile screenshot`} />
            {p.caption && <figcaption className="font-hand mt-2 text-lg text-ink-soft">{p.caption}</figcaption>}
          </Reveal>
        ))}
      </div>
    )

  // Linked site cards: [{ label, url }]
  if (block.links)
    return (
      <ul className="flex flex-wrap gap-2">
        {block.links.map((l) => (
          <li key={l.url}>
            <a
              href={l.url}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-transform hover:-translate-y-0.5 ${toneSoft[project.tone]}`}
            >
              {l.label} <span aria-hidden>↗</span>
            </a>
          </li>
        ))}
      </ul>
    )

  return null
}

export default function CaseStudy() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index]
  const cs = project?.caseStudy

  useEffect(() => {
    if (project?.caseStudy) document.title = `${project.name} | Shamil`
    return () => {
      document.title = 'Shamil | UI/UX Designer · Web Designer · Frontend'
    }
  }, [project])

  if (!project || !cs) return <NotFound />

  // Next project that also has a case study (wraps around)
  const withCaseStudies = projects.filter((p) => p.caseStudy)
  const next = withCaseStudies.length > 1
    ? withCaseStudies[(withCaseStudies.indexOf(project) + 1) % withCaseStudies.length]
    : null

  // Sections with no blocks are skipped, and numbering follows what's shown
  const sections = (cs.sections ?? []).filter((sec) => sec.blocks?.length)

  return (
    <article key={project.slug} className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 md:pt-14">
      <Link
        to="/#work"
        className="label-mono inline-flex min-h-10 items-center gap-1.5 text-ink-soft transition-colors hover:text-ink"
      >
        <span aria-hidden>←</span> All work
      </Link>

      {/* ── Intro ── */}
      <header className="mt-6 grid gap-10 md:grid-cols-12 md:items-end">
        <Reveal className="md:col-span-7" y={30}>
          <p className="flex items-center gap-3">
            <span className="label-mono">Case study</span>
            <span aria-hidden className="h-px w-8 bg-ink" />
            <span className="accent text-2xl leading-none text-ink-faint">No.{pad(index + 1)}</span>
          </p>
          <h1 className="headline mt-4 text-6xl sm:text-7xl md:text-8xl">{project.name}</h1>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-ink-soft">
            <DraftText text={project.summary} />
          </p>
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {project.tags.map((t) => (
              <li key={t} className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${toneSoft[project.tone]}`}>
                {t}
              </li>
            ))}
          </ul>
        </Reveal>

        <Stagger as="dl" gap={0.08} delay={0.25} className="grid grid-cols-2 gap-3 md:col-span-5">
          <MetaNote label="Role" tone="sun" rotate={-1.5}>
            {project.role ?? <TBD>Your role</TBD>}
          </MetaNote>
          <MetaNote label="Year" tone="sky" rotate={1}>
            {project.year ?? <TBD>Year</TBD>}
          </MetaNote>
          <MetaNote label="Type" tone="mint" rotate={1.5}>
            {cs.type ?? project.tags[0]}
          </MetaNote>
          <MetaNote label="Live site" tone="blush" rotate={-1}>
            {project.link ? (
              <a href={project.link} target="_blank" rel="noreferrer" className="underline decoration-2 underline-offset-2">
                {project.link.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')} ↗
              </a>
            ) : (
              <span className="font-normal text-ink-faint">Not public</span>
            )}
          </MetaNote>
        </Stagger>
      </header>

      {/* ── Lead image ── */}
      <Reveal className="relative mt-12 md:mt-16" y={50} delay={0.35} duration={0.9}>
        <Tape tone={project.tone} rotate={-4} className="absolute -top-2.5 left-10 z-10 w-28" />
        <ProjectVisual image={project.image} name={project.name} tone={project.tone} className="shadow-paper" />
      </Reveal>

      {/* ── Sections ── */}
      <div className="mt-16">
        {sections.map((sec, i) => (
          <Section key={sec.title} n={i + 1} title={sec.title}>
            <div className="space-y-6">
              {sec.blocks.map((block, j) => (
                <Block key={j} block={block} project={project} />
              ))}
            </div>
          </Section>
        ))}
      </div>

      {/* ── Footer nav ── */}
      <nav aria-label="More work" className="mt-6 flex flex-col gap-4 border-t border-ink pt-8 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/#work" className="label-mono inline-flex min-h-10 items-center gap-1.5 text-ink-soft hover:text-ink">
          <span aria-hidden>←</span> Back to all work
        </Link>
        {next && next.slug !== project.slug && (
          <Link to={`/work/${next.slug}`} className="group text-right">
            <span className="label-mono block text-ink-faint">Next case study</span>
            <span className="headline block text-3xl transition-transform group-hover:translate-x-1">
              {next.name} <span aria-hidden>→</span>
            </span>
          </Link>
        )}
      </nav>
    </article>
  )
}
