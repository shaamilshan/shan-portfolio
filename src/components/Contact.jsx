import { useState } from 'react'
import { contact } from '../data/contact'
import { TBD } from './ui/Placeholder'
import { motion } from 'motion/react'
import { SectionHeading, Tape } from './ui/Annotations'
import { Reveal } from './ui/Reveal'
import { VIEWPORT } from './ui/motion'

const YEAR = new Date().getFullYear()

/** Postage stamp with perforated edge */
function Stamp() {
  return (
    <div aria-hidden className="rotate-3 bg-paper p-1.5 shadow-paper">
      <div
        className="flex h-24 w-20 flex-col items-center justify-center bg-sun"
        style={{ outline: '4px dotted var(--color-paper)', outlineOffset: '-2px' }}
      >
        <span className="headline text-4xl">S</span>
        <span className="label-mono mt-1 text-[8px]">Design + Code</span>
      </div>
    </div>
  )
}

/** Round postmark in redline ink */
function Postmark() {
  return (
    <svg aria-hidden viewBox="0 0 120 120" className="size-24 -rotate-12 text-spec opacity-80">
      <defs>
        <path id="pm-circle" d="M60 60 m-42 0 a42 42 0 1 1 84 0 a42 42 0 1 1 -84 0" />
      </defs>
      <circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="60" cy="60" r="30" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text fill="currentColor" style={{ font: '600 10px var(--font-mono)', letterSpacing: '0.2em' }}>
        <textPath href="#pm-circle">{`${contact.location.toUpperCase()} · ${YEAR} ·`}</textPath>
      </text>
      <text x="60" y="66" textAnchor="middle" fill="currentColor" style={{ font: 'italic 20px var(--font-serif)' }}>
        hello
      </text>
    </svg>
  )
}

/** One "address line" on the postcard */
function AddressLine({ label, children }) {
  return (
    // Phones: label sits above the value so the value gets the full width.
    // Wider screens: label on the left, like an address line on a postcard.
    <li className="flex flex-col gap-1.5 border-b border-dotted border-ink/40 pb-2.5 pt-2 sm:min-h-12 sm:flex-row sm:items-end sm:gap-3 sm:pb-1.5 sm:pt-0">
      <span className="label-mono shrink-0 text-[10px] text-ink-faint sm:w-20 sm:pb-1 sm:text-[11px]">{label}</span>
      <span className="min-w-0 flex-1">{children}</span>
    </li>
  )
}

function EmailLine() {
  const [copied, setCopied] = useState(false)
  if (!contact.email) return <TBD>Email address</TBD>

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable — the mailto link still works */
    }
  }

  return (
    <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <a
        href={`mailto:${contact.email}`}
        className="text-base font-semibold underline decoration-spec/40 decoration-2 underline-offset-4 [overflow-wrap:anywhere] hover:decoration-spec sm:text-lg"
      >
        {contact.email}
      </a>
      <button
        type="button"
        onClick={copy}
        data-cursor="Copy email"
        className="label-mono min-h-8 rounded-full border border-ink/30 px-3 text-[10px] transition-colors hover:border-ink hover:bg-ink hover:text-paper"
      >
        <span aria-live="polite">{copied ? 'Copied ✓' : 'Copy'}</span>
      </button>
    </span>
  )
}

export default function Contact() {
  const links = contact.links.filter((l) => l.show)

  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-5 pb-24 pt-16 sm:px-8 md:pb-32 md:pt-24">
      <SectionHeading id="contact-title" index="03" note="have something in mind?" title="Let's" accent="talk." />

      {/* Postcard */}
      <Reveal className="relative mt-14 md:-rotate-1" y={60} rotate={-2} duration={1}>
        <Tape tone="mint" rotate={-12} className="absolute -left-4 -top-2 z-10 w-24" />
        <Tape tone="blush" rotate={14} className="absolute -right-4 -top-2 z-10 hidden w-24 sm:block" />

        <article className="grid grid-cols-1 rounded-lg bg-[#fffdf8] shadow-paper ring-1 ring-ink/10 md:grid-cols-2">
          {/* Message side */}
          <div className="flex min-w-0 flex-col justify-between gap-8 p-6 sm:p-10">
            <p className="font-hand text-3xl leading-snug text-ink sm:text-4xl">
              Got a project, a role, or just want to say hi? Send me an email. I'd love to hear from you.
            </p>
            <p className="font-hand text-3xl text-ink-soft">Shamil</p>
          </div>

          {/* Address side */}
          <div className="relative min-w-0 border-t border-dashed border-ink/30 p-6 sm:p-10 md:border-l md:border-t-0">
            <div className="flex items-start justify-between gap-4">
              {/* Postmark gets "stamped" on, then the stamp lands */}
              <motion.div
                initial={{ opacity: 0, scale: 1.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={VIEWPORT}
                transition={{ type: 'spring', stiffness: 500, damping: 22, delay: 0.7 }}
              >
                <Postmark />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: -30, rotate: 18 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={VIEWPORT}
                transition={{ type: 'spring', stiffness: 300, damping: 14, delay: 0.5 }}
              >
                <Stamp />
              </motion.div>
            </div>

            <ul className="mt-6 space-y-2">
              <AddressLine label="Email">
                <EmailLine />
              </AddressLine>
              {contact.phone && (
                <AddressLine label="Phone">
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <a
                      href={`tel:${contact.phone.replace(/\s/g, '')}`}
                      data-cursor="Call me"
                      className="text-base font-semibold hover:text-spec sm:text-lg"
                    >
                      {contact.phone}
                    </a>
                    <a
                      href={`https://wa.me/${contact.phone.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="Chat on WhatsApp"
                      className="label-mono inline-flex min-h-8 items-center rounded-full border border-ink/30 px-3 text-[10px] transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                    >
                      WhatsApp ↗
                    </a>
                  </span>
                </AddressLine>
              )}
              {links.map((l) => (
                <AddressLine key={l.label} label={l.label}>
                  {l.url ? (
                    <a
                      href={l.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[15px] font-semibold break-words hover:text-spec sm:text-base"
                    >
                      {l.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}{'\u00a0'}<span aria-hidden>↗</span>
                    </a>
                  ) : (
                    <TBD>Link</TBD>
                  )}
                </AddressLine>
              ))}
              {contact.cv && (
                <AddressLine label="CV">
                  <a href={contact.cv} download data-cursor="Download CV" className="inline-flex items-center gap-1 font-semibold hover:text-spec">
                    Download PDF <span aria-hidden>↓</span>
                  </a>
                </AddressLine>
              )}
            </ul>
          </div>
        </article>
      </Reveal>
    </section>
  )
}
