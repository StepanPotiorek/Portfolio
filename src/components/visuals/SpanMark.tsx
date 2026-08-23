import styles from './SpanMark.module.css'
import { Reveal } from '../ui/Reveal'

interface SpanMarkProps {
  sideA: string
  sideB: string
  description: string
}

/**
 * The bridge metaphor as pure editorial geometry:
 * two words, one fine line, one point at its center.
 * The line draws itself on reveal; static and complete without motion.
 */
export function SpanMark({ sideA, sideB, description }: SpanMarkProps) {
  return (
    <Reveal>
      <div className={styles.span} role="img" aria-label={description}>
        <span className={styles.end}>{sideA}</span>
        <span className={styles.lineTrack} aria-hidden="true">
          <span className={styles.line} />
          <span className={styles.node} />
        </span>
        <span className={styles.end}>{sideB}</span>
      </div>
    </Reveal>
  )
}
