import { motion } from 'motion/react'
import { EASE, VIEWPORT, itemVariants } from './motion'

/**
 * Scroll-reveal helpers built on Motion (Framer Motion).
 * Everything animates once, the first time it scrolls into view.
 * Reduced-motion users get no movement (see <MotionConfig reducedMotion="user"> in App).
 */

/** Fade + rise into place. `as` picks the element (div, li, article, section…). */
export function Reveal({ as = 'div', delay = 0, y = 28, x = 0, rotate = 0, scale = 1, duration = 0.7, children, ...props }) {
  const Comp = motion[as] ?? motion.div
  return (
    <Comp
      initial={{ opacity: 0, y, x, rotate, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, rotate: 0, scale: 1 }}
      viewport={VIEWPORT}
      transition={{ duration, delay, ease: EASE }}
      {...props}
    >
      {children}
    </Comp>
  )
}

/** Parent that reveals its <StaggerItem> children one after another. */
export function Stagger({ as = 'div', gap = 0.08, delay = 0, children, ...props }) {
  const Comp = motion[as] ?? motion.div
  return (
    <Comp
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
      {...props}
    >
      {children}
    </Comp>
  )
}

export function StaggerItem({ as = 'div', variants = itemVariants, children, ...props }) {
  const Comp = motion[as] ?? motion.div
  return (
    <Comp variants={variants} {...props}>
      {children}
    </Comp>
  )
}
