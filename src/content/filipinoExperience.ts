import type { StoryBlock } from '../types/content'

/**
 * FILIPINO WORKFORCE EXPERIENCE — part of Proof.
 *
 * Integrity rules (brief §7):
 * - No invented achievements, dates, companies, numbers or responsibilities.
 * - Workers are people, never "labor units".
 * - Specific stories wait for Štěpán's facts (`entries` below).
 */
export const filipinoExperience = {
  kicker: 'Filipino workers in the Czech Republic',

  /** Drafted for review — grounded in brief §7 themes only. */
  lead: {
    text: 'The heart of my current experience: supporting people who moved across the world for work — and making sure they are treated as people while they build their lives here.',
    kind: 'placeholder',
  },

  /** Themes of the work — factual scope from brief §7, not achievements. */
  themes: [
    'worker support',
    'communication across language and culture',
    'accommodation coordination',
    'workplace situations',
    'dialogue between workers and management',
    'adaptation to a new country',
    'practical problem solving',
    'relationship building',
  ] as string[],

  /** Real stories — awaiting Štěpán's material; empty until then. */
  entries: [] as StoryBlock[],

  /** Drafted for review — paraphrases the integrity rule of brief §7. */
  respectNote: {
    text: 'They are people — with families, concerns, ambitions and hopes for the future. My job is to make sure systems remember that.',
    kind: 'placeholder',
  },
}
