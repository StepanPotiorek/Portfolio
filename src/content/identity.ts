import type { FactKind } from '../types/content'

/** Call-to-action button; `enabled` governs render, `variant` its style. */
export interface Cta {
  label: string
  href: string
  enabled: boolean
  variant: 'solid' | 'ghost'
}

/**
 * ARRIVAL — hero. Introduces the person, not the job title.
 * Identity-first: people, coordination, service, responsibility.
 * Drafted from the approved positioning; all copy flagged for review.
 */
export const arrival = {
  /** Eyebrow — the three working verbs. */
  eyebrow: 'People · Operations · Service',

  /**
   * Main headline — human-centered, not a job-title declaration.
   * Coordination framed as service, not authority.
   */
  headline: {
    text: 'I work with people. I coordinate what is complex. I take responsibility for making their experience better.',
    kind: 'placeholder' as FactKind,
  },

  /** Subhead — the intersection, with international workforce support. */
  subhead: {
    text: 'My work sits where people, coordination and practical problem-solving meet — shaped by real experience supporting an international workforce across languages and cultures.',
    kind: 'placeholder' as FactKind,
  },

  /** Quiet foundation line — faith framed honestly, never preached at. */
  foundation: {
    text: 'This is how I serve — because of what I believe.',
    kind: 'placeholder' as FactKind,
  },

  /**
   * Restrained CTAs. Only `enabled` items render, so no dead anchors ship;
   * work/journey/connect unlock with their sections.
   */
  ctas: [
    { label: 'Get to Know Me', href: '#who-i-am', enabled: true, variant: 'ghost' },
    { label: 'Explore My Work', href: '#building', enabled: false, variant: 'solid' },
    { label: 'Connect', href: '#horizon', enabled: false, variant: 'ghost' },
  ] as Cta[],

  bridge: {
    sideA: 'People',
    sideB: 'Organizations',
    /** Accessible description of the visual metaphor. */
    description:
      'A fine line connects the words People and Organizations, with a single point at its center — the space where Štěpán works.',
  },
}

/**
 * WHO I AM — beginning of the personal narrative (user Phase 0 §8).
 * Not a biography. No invented facts; biographical prose waits in placeholders.
 */
export const whoIAm = {
  kicker: 'Who am I?',
  title: 'Who I Am',

  paragraphs: [
    {
      text: 'My name is Štěpán. I work with people — across languages, cultures and paperwork — and I am careful not to confuse what someone does with who someone is.',
      kind: 'placeholder' as FactKind,
    },
    {
      text: 'Coordination is my profession. It describes how I serve — not the whole of who I am.',
      kind: 'placeholder' as FactKind,
    },
  ],

  /** Elegant margin-note device marking where real biography will live. */
  authorNote:
    'Awaiting the author — a few true lines about life beyond the job will live here.',

  /** Quiet pull toward the foundation, discovered later (Bedrock). */
  foundationTeaser: {
    text: 'Underneath all of this sits a foundation I take seriously. It has a name, and it becomes clear further along.',
    kind: 'placeholder' as FactKind,
  },
}
