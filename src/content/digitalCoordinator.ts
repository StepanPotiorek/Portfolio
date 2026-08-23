import type { CaseStudy } from '../types/content'

/**
 * BUILDING — Digital Coordinator case study.
 * Presented honestly as a project in development (brief §8).
 * Narrative fields are drafted from Štěpán's brief — flagged for review.
 */
export const digitalCoordinator = {
  kicker: 'What am I building?',

  /** Drafted thesis for review — "builder, not only identifier of problems". */
  lead: {
    text: 'I don’t only want to identify problems. I want to build solutions.',
    kind: 'placeholder',
  },

  caseStudy: {
    name: 'Digital Coordinator',
    url: 'https://digitalcoordinator.eu/',
    status: 'in-development',

    problem:
      'Filipino workers in the Czech Republic face practical barriers far from home: information gaps, language, bureaucracy, everyday logistics.',
    idea: 'A practical digital platform that supports Filipino workers in everyday life in Czechia.',
    product:
      'Placeholder — describe what exists today (features, scope) once confirmed.',

    whyItMatters:
      'The problems are real and recurring; a tool can carry some of the weight so people are left with more capacity for their actual lives.',

    buildingNow: ['Placeholder — list concrete work in progress when confirmed.'],

    vision:
      'A dependable companion for international workers — so being far from home is one challenge fewer.',
  } satisfies CaseStudy & { buildingNow: string[] },

  /** Honest-status caption rendered next to the case study title. */
  statusNote: {
    text: 'A real project, honestly early — shared because the thinking matters, not to overstate maturity.',
    kind: 'placeholder',
  },
}
