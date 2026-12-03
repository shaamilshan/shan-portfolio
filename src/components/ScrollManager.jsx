import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * On route change: jump to the #hash target if there is one (e.g. /#work from a
 * case-study page), otherwise scroll to the top of the new page.
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      // Wait a frame so the target section has rendered
      const id = hash.slice(1)
      const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' }), 0)
      return () => clearTimeout(t)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}
