import { contact } from '../data/contact'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-ink">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 sm:flex-row sm:px-8">
        <span className="headline text-xl text-ink">
          Shamil<span className="text-spec">.</span>
        </span>
        <p className="label-mono flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-ink-soft">
          <span>{contact.location}</span>
          <span aria-hidden className="text-ink-faint">·</span>
          <span className="whitespace-nowrap">© {YEAR}</span>
        </p>
      </div>
    </footer>
  )
}
