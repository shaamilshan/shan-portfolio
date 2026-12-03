import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { contact } from '../data/contact'

// Sections tracked on the homepage. `home` isn't shown as a menu item — the wordmark links there.
const sections = ['home', 'work', 'about', 'contact']
const menu = [
  { id: 'work', label: 'Work', n: '01' },
  { id: 'about', label: 'About', n: '02' },
  { id: 'contact', label: 'Contact', n: '03' },
]

/** Plain #anchor on the homepage (smooth in-page scroll); router link to /#id from other pages. */
function SectionLink({ id, onHome, ...props }) {
  return onHome ? <a href={`#${id}`} {...props} /> : <Link to={`/#${id}`} {...props} />
}

export default function Navbar() {
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const [scrollActive, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  // Case-study pages belong to "Work"; other pages highlight nothing
  const active = onHome ? scrollActive : pathname.startsWith('/work/') ? 'work' : null

  useEffect(() => {
    // Cheap enough to run on every scroll event: a handful of getBoundingClientRect calls
    const update = () => {
      setScrolled(window.scrollY > 8)
      if (!onHome) return
      const line = window.innerHeight * 0.4
      let current = sections[0]
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      // At the very bottom, the last section wins even if it's short
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = sections[sections.length - 1]
      }
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [onHome])

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? 'border-ink/15 bg-paper/90 backdrop-blur-md' : 'border-transparent bg-transparent'
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Wordmark */}
        <SectionLink id="home" onHome={onHome} className="group flex items-baseline gap-1" aria-label="Shamil, home" data-cursor="Home">
          <span className="headline text-2xl">Shamil</span>
          <span aria-hidden className="size-2 rounded-full bg-spec transition-transform group-hover:scale-125" />
        </SectionLink>

        {/* Table of contents */}
        <div className="flex items-center gap-1 sm:gap-6">
          <ul className="flex items-center gap-0.5 sm:gap-6">
            {menu.map((l) => {
              const isActive = active === l.id
              return (
                <li key={l.id}>
                  <SectionLink
                    id={l.id}
                    onHome={onHome}
                    aria-current={isActive ? 'true' : undefined}
                    className="group relative isolate flex min-h-10 items-center gap-1.5 px-2 sm:px-0"
                  >
                    <span className="label-mono hidden text-[10px] text-ink-faint sm:inline">{l.n}</span>
                    <span
                      className={`relative text-[15px] font-semibold transition-colors ${
                        isActive ? 'text-ink' : 'text-ink-soft group-hover:text-ink'
                      }`}
                    >
                      {l.label}
                      {/* Highlighter mark under the active item */}
                      <span
                        aria-hidden
                        className={`absolute -inset-x-1 bottom-0.5 -z-10 h-2 origin-left -rotate-1 rounded-sm bg-sun transition-transform duration-300 ${
                          isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </span>
                  </SectionLink>
                </li>
              )
            })}
          </ul>

          {contact.cv && (
            <a
              href={contact.cv}
              download
              data-cursor="Download CV"
              className="label-mono hidden min-h-9 items-center rounded-full border border-ink bg-ink px-4 text-paper transition-colors hover:bg-ink-soft sm:flex"
            >
              CV ↓
            </a>
          )}
        </div>
      </nav>
    </header>
  )
}
