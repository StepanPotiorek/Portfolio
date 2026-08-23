import type { Belief } from '../types/content'

/**
 * BEDROCK — the faith foundation, mid-page by design (decision A).
 * Discovered, never announced. No religious imagery anywhere.
 */
export const bedrock = {
  kicker: 'What do I believe?',

  /** Štěpán's own confession (brief §4) — set alone, given silence around it. */
  confession: {
    text: 'I am a child of God.\nI love my Father, and He loves me.',
    kind: 'fact',
  },

  /** Drafted framing for review — pairs faith with its professional consequence. */
  lead: {
    text: 'Before roles and titles, there is a foundation. Mine is not professional.',
    kind: 'placeholder',
  },

  /** Drafted bridge-out sentence — faith explains professionalism. */
  exit: {
    text: 'This is not a separate part of my life that stays home on workdays. It is why people trust me with people.',
    kind: 'placeholder',
  },

  /**
   * Belief statements drafted for review — each with an `echo` naming the
   * commercial consequence (Plan v2 §3). Replace/adjust with Štěpán.
   */
  beliefs: [
    {
      id: 'value-and-responsibility',
      statement: 'Every person carries real value — and real responsibility.',
      echo: 'It is why I keep standards high while treating people with dignity.',
      kind: 'placeholder',
    },
    {
      id: 'faith-in-practice',
      statement: 'Faith shows up in how you treat the person in front of you.',
      echo: 'Service is not a department. It is a posture.',
      kind: 'placeholder',
    },
    {
      id: 'trust-in-small-moments',
      statement: 'Trust is built in small, kept moments.',
      echo: 'Reliability is love in its most practical form.',
      kind: 'placeholder',
    },
  ] as Belief[],
}
