import type { FactKind } from '../types/content'

/**
 * MORE THAN A JOB TITLE — the person behind the professional identity.
 *
 * A downward storytelling descent, mirroring the site's depth architecture:
 *   ROLE → HOW I WORK → PEOPLE → FOUNDATION
 *
 * Coordination is framed as service and responsibility, never authority.
 * No invented stories; the Filipino-experience section uses clearly marked
 * placeholders until real material is supplied.
 */
export const story = {
  kicker: 'Behind the role',
  title: 'More Than a Job Title',

  /** Overline thesis (brief's core idea) — drafted for review. */
  thesis: {
    text: 'A job title describes what I do. It does not fully describe who I am.',
    kind: 'placeholder' as FactKind,
  },

  /** Leading line toward the coordinator contrast — drafted for review. */
  lead: {
    text: 'My journey taught me that working with people is not primarily about managing them.',
    kind: 'placeholder' as FactKind,
  },

  /** Coordinator, redefined — the strongest professional insight here. */
  coordinator: {
    kicker: 'Coordinator, redefined',
    intro:
      'Coordinator is a role I have performed. It is not the complete definition of who I am.',

    /** The two ways the title can be read. */
    contrast: {
      before: {
        label: 'You can coordinate by',
        points: [
          'telling people what to do',
          'checking that tasks are done',
          'passing messages between sides',
        ],
      },
      after: {
        label: 'I try to coordinate by',
        points: [
          'listening before acting',
          'understanding each situation',
          'connecting people with organizations',
          'taking responsibility for finding a solution',
        ],
      },
    } as { before: { label: string; points: string[] }; after: { label: string; points: string[] } },

    /** Štěpán's own memory line (brief §5) — verbatim, a known fact. */
    memory: {
      text: 'I don’t want to be remembered as the person who simply told people what to do. I want to be remembered as the person who was there when they needed someone.',
      kind: 'fact' as FactKind,
    },
  },

  /** How I actually work — one verb after another, revealed progressively. */
  verbs: {
    kicker: 'How I work',
    items: [
      { verb: 'Listen', note: 'Attention comes first.' },
      { verb: 'Understand', note: 'See what it means for the person.' },
      { verb: 'Communicate', note: 'Speak across language and culture.' },
      { verb: 'Connect', note: 'Bring the two sides together.' },
      { verb: 'Support', note: 'Stay present while things move.' },
      { verb: 'Solve', note: 'Carry it to a real resolution.' },
    ],
  } as { kicker: string; items: { verb: string; note: string }[] },

  /**
   * FILIPINO WORKFORCE EXPERIENCE — people, never a category.
   * Only known themes here; specific stories wait in placeholders.
   */
  filipino: {
    kicker: 'The people I work with',
    title: 'Workers, not a workforce',
    lead: {
      text: 'Part of my experience is supporting Filipino workers building their lives in the Czech Republic.',
      kind: 'placeholder' as FactKind,
    },
    themes: [
      'trust',
      'cultural understanding',
      'communication',
      'patience',
      'practical support',
      'relationships',
      'adaptation',
      'being available when something goes wrong',
    ] as string[],
    /** Marked placeholder — real story to be supplied by Štěpán. */
    placeholderNote:
      'A real story will live here — told with permission. Until then, these are the values it will carry.',
  },

  /** Quiet departure toward the deeper foundation (future Bedrock). */
  departure: {
    text: 'The way I work with people comes from somewhere deeper than a role. That is the foundation — and it runs underneath everything.',
    kind: 'placeholder' as FactKind,
  },
}
