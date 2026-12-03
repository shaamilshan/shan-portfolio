import { about } from '../data/about'
import TapedPhoto from './ui/TapedPhoto'
import { DraftText } from './ui/Placeholder'
import { ComponentTag, SectionHeading, Tape } from './ui/Annotations'
import { Reveal, Stagger, StaggerItem } from './ui/Reveal'

const toneSoft = { sun: 'bg-sun-soft', mint: 'bg-mint-soft', blush: 'bg-blush-soft', sky: 'bg-sky-soft' }
const toneDot = { sun: 'bg-sun', mint: 'bg-mint', blush: 'bg-blush', sky: 'bg-sky' }

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
      <SectionHeading id="about-title" index="02" note="a bit about me" title="About" accent="me" />

      <div className="mt-14 grid gap-14 md:grid-cols-12 md:gap-10">
        {/* Portrait */}
        <div className="md:col-span-4">
          <Reveal className="relative mx-auto max-w-[14rem] sm:max-w-[16rem] md:mx-0" y={50} rotate={-10} scale={0.92} duration={0.9}>
            <TapedPhoto
              src={about.portrait}
              alt="Shamil working on a laptop"
              position={about.portraitPosition}
              caption={about.portraitCaption}
              rotate={-3}
              placeholder="Portrait (optional)"
            />
            <ComponentTag name="Shamil" className="absolute -right-4 top-8 rotate-3" />
          </Reveal>
          <Reveal as="p" delay={0.4} y={12} className="font-hand mt-8 hidden -rotate-2 text-xl text-ink-soft md:block">
            co-founder at Zenorix<br />
            designer who ships
          </Reveal>
        </div>

        {/* Letter-style sheet */}
        <Reveal className="md:col-span-8" delay={0.15} y={40} duration={0.9}>
          <article className="relative rounded-lg bg-[#fffdf8] p-6 shadow-paper ring-1 ring-ink/10 sm:p-10">
            <Tape tone="sky" rotate={-8} className="absolute -left-3 -top-2" />
            <Tape tone="blush" rotate={10} className="absolute -right-3 -top-2 hidden sm:block" />

            <p className="accent text-pretty text-3xl leading-[1.15] sm:text-4xl">{about.lead}</p>

            {about.paragraphs.map((p, i) => (
              <p key={i} className="mt-5 text-pretty text-lg leading-relaxed text-ink-soft">
                <DraftText text={p} />
              </p>
            ))}

            {/* Skills */}
            <div className="mt-10 border-t border-dashed border-ink/25 pt-8">
              <h3 className="label-mono mb-5 text-ink">What I work with</h3>
              <Stagger as="dl" className="space-y-4" gap={0.07}>
                {about.skills.map((s) => (
                  <StaggerItem key={s.group} className="grid gap-2 sm:grid-cols-[7rem_1fr] sm:items-baseline">
                    <dt className="label-mono flex items-center gap-2 text-ink-soft">
                      <span aria-hidden className={`size-2 rounded-full ${toneDot[s.tone]}`} />
                      {s.group}
                    </dt>
                    <dd>
                      <ul className="flex flex-wrap gap-1.5">
                        {s.items.map((item) => (
                          <li key={item} className={`rounded-full px-3 py-1 text-sm font-medium ${toneSoft[s.tone]}`}>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </StaggerItem>
                ))}
              </Stagger>
              {about.skillsNote && (
                <p className="mt-5 text-sm">
                  <DraftText text={`[${about.skillsNote}]`} />
                </p>
              )}
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
