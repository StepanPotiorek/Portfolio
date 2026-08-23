import type { TimelineEntry } from '../types/content'

/**
 * PROOF — professional journey timeline.
 *
 * INTEGRITY: empty by design. No employment history, dates, employers,
 * achievements, numbers or responsibilities may appear until Štěpán
 * supplies them as facts. Entries are added one by one with kind: 'fact'.
 */
export const journey = {
  kicker: 'What have I experienced?',

  /** Drafted for review. */
  lead: {
    text: 'Experience so far — told through what it taught me about people and organizations.',
    kind: 'placeholder',
  },

  entries: [] as TimelineEntry[],
}
