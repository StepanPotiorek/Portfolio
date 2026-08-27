import type { FactKind } from '../types/content'

/**
 * PERSONAL MOTTO — Štěpán's own motto, kept in Czech (verbatim).
 *
 * Rooted in the teaching of Jesus Christ. It is a connecting principle:
 *   JESUS CHRIST → how I see people → how I treat people → how I serve → how I work
 *
 * INVIOLABLE: the Czech wording must never be paraphrased in its primary
 * presentation. It stays Czech while the rest of the site is English-first.
 */
export const motto = {
  /** Primary presentation — exact Czech wording (must not be rewritten). */
  czech: 'Jak chcete, aby lidé jednali s vámi, tak jednejte vy s nimi.',

  /** Subtle, respectful origin — the principle, not decoration. */
  origin: 'Jesus Christ',

  /** The professional consequence that ties the motto to coordination. */
  profession: {
    text: 'I want to treat people with the same respect, patience and dignity I would want to receive myself — international workers, colleagues, managers, employers, candidates, partners. Everyone I work with.',
    kind: 'placeholder' as FactKind,
  },

  /** English gloss shown only as a subtle secondary label, never the headline. */
  english: 'Treat others as you would want to be treated.',
}
