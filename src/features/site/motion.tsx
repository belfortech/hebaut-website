import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { type CSSProperties, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Signature easing — a soft, confident settle (matches the former CSS curve). */
const EASE = [0.16, 1, 0.3, 1] as const

type Direction = 'up' | 'down' | 'left' | 'right' | 'none'

const OFFSET: Record<Direction, { x?: number; y?: number; scale?: number }> = {
  up: { y: 28 },
  down: { y: -28 },
  left: { x: 28 },
  right: { x: -28 },
  none: { scale: 0.98 },
}

/** Re-exported for callers that still want the boolean (now backed by framer-motion). */
export function usePrefersReducedMotion() {
  return useReducedMotion() ?? false
}

interface RevealProps {
  children: ReactNode
  className?: string
  /** Direction the content travels in from. */
  dir?: Direction
  /** Delay in ms — use with an index to stagger a grid/list manually. */
  delay?: number
  /** Duration in ms. */
  duration?: number
  style?: CSSProperties
}

/**
 * Fades/slides content in the first time it enters the viewport, powered by
 * framer-motion. Respects prefers-reduced-motion (renders fully visible).
 */
export function Reveal({ children, className, dir = 'up', delay = 0, duration = 700, style }: RevealProps) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={cn(className)}
      style={style}
      initial={reduce ? false : { opacity: 0, ...OFFSET[dir] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12, margin: '0px 0px -8% 0px' }}
      transition={{ duration: duration / 1000, ease: EASE, delay: delay / 1000 }}
    >
      {children}
    </motion.div>
  )
}

const CONTAINER: Variants = {
  hidden: {},
  show: (gap: number = 0.09) => ({ transition: { staggerChildren: gap, delayChildren: 0.05 } }),
}

const ITEM: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

/**
 * Staggers its direct `StaggerItem` children in, one after another, when the
 * group scrolls into view. Keeps the element's own layout classes intact.
 */
export function Stagger({ children, className, gap = 0.09 }: { children: ReactNode; className?: string; gap?: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={cn(className)}
      custom={gap}
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount: 0.15, margin: '0px 0px -8% 0px' }}
      variants={CONTAINER}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <motion.div className={cn(className)} style={style} variants={ITEM}>
      {children}
    </motion.div>
  )
}
