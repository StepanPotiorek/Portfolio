import type { BridgeSide, FactKind, Principle } from '../types/content'

/**
 * CRAFT — professional philosophy.
 * The five principles are Štěpán's own framework (brief §6).
 * Commitment sentences are drafted from his framework — flagged for review.
 */
export const craft = {
  kicker: 'How does that become my professional philosophy?',
  lead: 'For me, coordination is not giving instructions. It is a sequence:',

  principles: [
    {
      id: 'listen',
      name: 'Listen',
      commitment: 'Attention comes before solutions.',
      kind: 'placeholder',
    },
    {
      id: 'understand',
      name: 'Understand',
      commitment:
        'Find what the situation means for the person, not just for the process.',
      kind: 'placeholder',
    },
    {
      id: 'connect',
      name: 'Connect',
      commitment: 'Bring the two sides into one conversation.',
      kind: 'placeholder',
    },
    {
      id: 'support',
      name: 'Support',
      commitment: 'Stand beside people while things move.',
      kind: 'placeholder',
    },
    {
      id: 'solve',
      name: 'Solve',
      commitment:
        'Carry problems to a real resolution — on both sides of the bridge.',
      kind: 'placeholder',
    },
  ] as (Principle & { kind: FactKind })[],

  bridge: {
    sideA: {
      id: 'people',
      name: 'People',
      aspects: ['needs', 'concerns', 'communication', 'adaptation', 'support'],
    },
    sideB: {
      id: 'organization',
      name: 'Organization',
      aspects: ['expectations', 'operations', 'standards', 'goals'],
    },
  } satisfies { sideA: BridgeSide; sideB: BridgeSide },

  /** Štěpán's closing line of Craft — his own words, brief §6. */
  balance: {
    text: 'My faith reminds me that every person has value. My profession reminds me that every person also has responsibilities. Good coordination respects both.',
    kind: 'fact' as FactKind,
  },

  /** Drafted connective line — flag for review with Štěpán. */
  balanceLead: {
    text: 'A coordinator connects two worlds:',
    kind: 'placeholder' as FactKind,
  },
}
