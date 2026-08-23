import type { ReactNode } from 'react'
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll'

interface RevealProps {
  children: ReactNode
  className?: string
  /** Stagger delay in ms before the transition starts. */
  delay?: number
}

/** Scroll-reveal wrapper — the only sanctioned entrance animation tier. */
export function Reveal({ children, className, delay }: RevealProps) {
  const ref = useRevealOnScroll<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className={className ? `reveal ${className}` : 'reveal'}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  )
}
