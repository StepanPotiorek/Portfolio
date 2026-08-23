import type { FactKind } from '../types/content'

/**
 * ARRIVAL — hero. Introduces the person and the space he works in.
 * Editorial statement drafted from the approved positioning; flagged for review.
 */
export const arrival = {
  kicker: 'People & Operations',

  /** Drafted headline statement for review — identity before job title. */
  statement: {
    text: 'The space between people and organizations is where I do my work.',
    kind: 'placeholder' as FactKind,
  },

  /** Drafted supporting line for review — how I think / what I do. */
  support: {
    text: 'Listening first. Connecting what belongs together. Staying until both sides arrive understood.',
    kind: 'placeholder' as FactKind,
  },

  /**
   * Restrained CTAs. Only `enabled` items render, so no dead anchors ship;
   * journey/work/connect unlock with their sections (Phase 2+).
   */
  ctas: [
    { label: 'Begin the story', href: '#who-i-am', enabled: true },
    { label: 'View my journey', href: '#proof', enabled: false },
    { label: 'View my work', href: '#building', enabled: false },
    { label: 'Connect', href: '#horizon', enabled: false },
  ],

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
