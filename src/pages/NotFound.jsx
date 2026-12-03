import { Link } from 'react-router-dom'
import { HandCircle } from '../components/ui/Annotations'

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-6xl flex-col items-center justify-center px-5 text-center">
      <p className="label-mono text-spec">Error 404</p>
      <h1 className="headline mt-6 text-6xl sm:text-8xl">
        Page <HandCircle><span className="accent">not</span></HandCircle> found
      </h1>
      <p className="mt-4 text-ink-soft">This page doesn't exist. Maybe it was never drawn.</p>
      <Link
        to="/"
        className="mt-10 inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-semibold text-paper transition-transform hover:-translate-y-0.5"
      >
        <span aria-hidden>←</span> Back home
      </Link>
    </section>
  )
}
