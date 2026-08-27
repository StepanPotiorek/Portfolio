import type { ReactNode } from 'react'
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll'

interface RevealListProps {
  children: ReactNode
  className?: string
  /** Delay between each child's reveal, in ms. */
  stagger?: number
  /** Item class placed on each direct child when revealing. */
  itemClass?: string
}

/**
 * Scroll-reveal for lists: observes the container and cascades `is-visible`
 * across its direct children with a per-child transition-delay, so items
 * reveal one after another. Falls back to fully-visible without JS/motion.
 */
export function RevealList({
  children,
  className,
  stagger = 90,
  itemClass = 'reveal-item',
}: RevealListProps) {
  const ref = useRevealOnScroll<HTMLDivElement>(itemClass, stagger)

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
