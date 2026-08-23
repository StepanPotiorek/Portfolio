import type { ValueCluster } from '../types/content'

/**
 * CONTRIBUTION — where value can be created.
 * Umbrella positioning + three approved strength clusters (Plan v2 §4).
 */
export const contribution = {
  kicker: 'Where can I create value?',

  /** Approved working positioning statement (Plan v1/v2). */
  umbrella: {
    text: 'I work in the space between people and organizations.',
    support:
      'Coordinator is one expression of how I work — not the limit of it.',
    kind: 'fact',
  },

  clusters: [
    {
      name: 'Connecting',
      strengths: [
        'connecting people',
        'communication',
        'relationship building',
        'cross-cultural understanding',
      ],
      roleFamilies: ['People Operations', 'International Recruitment', 'Onboarding'],
      proofPointer: 'proof',
    },
    {
      name: 'Supporting & Solving',
      strengths: ['worker support', 'problem solving', 'practical implementation'],
      roleFamilies: ['Workforce Support', 'Staffing', 'Employee Care'],
      proofPointer: 'proof',
    },
    {
      name: 'Organizing & Building',
      strengths: ['coordination', 'international workforce operations', 'building digital solutions'],
      roleFamilies: ['Project Coordination', 'Operations', 'Workforce tech'],
      proofPointer: 'building',
    },
  ] satisfies ValueCluster[],

  /** Openness statement (brief §11) — confident, not needy; drafted for review. */
  openness: {
    text: 'I know what I can bring. I know what I value. I am open to finding the right environment where those strengths create value.',
    kind: 'placeholder',
  },
}
