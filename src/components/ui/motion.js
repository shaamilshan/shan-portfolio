/** Shared animation settings (kept separate from components so hot reload keeps working). */
export const EASE = [0.22, 1, 0.36, 1] // soft "ease-out-quint"

export const VIEWPORT = { once: true, margin: '0px 0px -12% 0px' }

export const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
}
