import type { FactKind, Reference, ReferenceCategory } from '../types/content'

/**
 * REFERENCES — "People I've Worked With".
 *
 * Evidence of the person behind the professional titles: how care,
 * service, integrity, respect and responsibility sound in the words
 * of people on both sides of the bridge.
 *
 * Integrity rules (non-negotiable):
 * - Never invent a quote, name, position or organization.
 * - Quotes are recorded verbatim — never paraphrased into marketing.
 * - Publish names only with the person's explicit consent.
 * - Only `kind: 'fact'` entries render; the section stays invisible
 *   until the first real reference exists. No placeholder testimonials.
 *
 * To add one: append to `entries` below with kind: 'fact'.
 */
export const references = {
  kicker: 'In their words',
  title: 'People I’ve Worked With',

  /** Drafted for review — shown once real references exist. */
  lead: {
    text: 'How I work is best described by the people on both sides of the bridge.',
    kind: 'placeholder' as FactKind,
  },

  categoryLabels: {
    workers: 'Worker',
    managers: 'Manager',
    colleagues: 'Colleague',
    partners: 'Partner',
  } satisfies Record<ReferenceCategory, string>,

  entries: [] as Reference[],
}
