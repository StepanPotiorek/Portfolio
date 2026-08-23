import type { LabelCard } from '../types/content'

/**
 * CONVICTION — values flowing into how people are treated.
 * Home of signature interaction 1 ("more than a job label").
 */
export const conviction = {
  kicker: 'How does that shape how I treat people?',

  /** Core thesis of the site (brief §5) — Štěpán's words. */
  thesis: {
    text: 'People are more than their job title.',
    kind: 'fact',
  },

  /** Drafted lead-in for review. */
  lead: {
    text: 'It is easy to reduce a person to their function. Try these:',
    kind: 'placeholder',
  },

  /**
   * Illustrative composites — inspired by real situations, never presented
   * as specific individuals or facts. Always rendered with the caption.
   */
  labelCards: [
    {
      id: 'worker-214',
      label: 'Worker #214',
      person: 'A father who calls home every Sunday evening, three time zones away.',
      kind: 'illustrative-composite',
    },
    {
      id: 'candidate-118',
      label: 'Candidate · CV 118',
      person: 'First winter in Europe; still learning which bus goes to the plant.',
      kind: 'illustrative-composite',
    },
    {
      id: 'new-arrival',
      label: 'New arrival',
      person: 'The cook of the shared flat — everyone knows when it is his turn.',
      kind: 'illustrative-composite',
    },
    {
      id: 'coordinator',
      label: 'Workforce Coordinator',
      person: 'Štěpán — the one who notices that the Sunday calls matter.',
      kind: 'illustrative-composite',
    },
  ] as LabelCard[],

  caption:
    'Illustrative scenes, composed from the kinds of situations behind the work — not records of specific individuals.',

  /** His second core sentence (brief §5) — placed after the interaction. */
  memoryLine: {
    text: 'I don’t want to be remembered as the person who simply told people what to do. I want to be remembered as the person who was there when they needed someone.',
    kind: 'fact',
  },
}
