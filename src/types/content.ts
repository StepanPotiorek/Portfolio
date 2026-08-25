/**
 * Content model — every piece of copy on the site flows through these types.
 *
 * The integrity rule: facts about Štěpán's life and work may only enter the
 * site as `kind: 'fact'`. Anything drafted for review is `'placeholder'`;
 * anything illustrative (e.g. composite label-card people) is
 * `'illustrative-composite'` and must always be captioned as such.
 * A release gate (Phase 6) fails the build if unreviewed kinds ship.
 */

export type FactKind = 'fact' | 'illustrative-composite' | 'placeholder'

export type SectionId =
  | 'arrival'
  | 'bedrock'
  | 'conviction'
  | 'craft'
  | 'proof'
  | 'building'
  | 'contribution'
  | 'horizon'

/** One movement of the journey; doubles as navigation metadata. */
export interface Movement {
  id: SectionId
  label: string
  /** The visitor question this movement answers. */
  question: string
}

/** A belief statement paired with its professional consequence (`echo`). */
export interface Belief {
  id: string
  statement: string
  /** How this belief shows up in professional life — faith ↔ work pairing. */
  echo?: string
  kind: FactKind
}

export interface TimelineEntry {
  period?: string
  role: string
  org?: string
  summary: string
  highlights: string[]
  kind: FactKind
}

/** One card of the "more than a job label" interaction. */
export interface LabelCard {
  id: string
  /** The institutional label seen first. */
  label: string
  /** The human reality revealed on expansion. */
  person: string
  kind: FactKind
}

/** One step of the coordination method (LISTEN → … → SOLVE). */
export interface Principle {
  id: string
  name: string
  /** What the principle commits to, in one sentence. */
  commitment: string
}

/** Relationship group of a professional reference. */
export type ReferenceCategory = 'workers' | 'managers' | 'colleagues' | 'partners'

/**
 * A professional reference — someone's words about working with Štěpán.
 * Quotes must be verbatim and published only with the person's consent;
 * only `kind: 'fact'` entries ever render.
 */
export interface Reference {
  id: string
  quote: string
  name: string
  /** Role and/or relationship to Štěpán. */
  role?: string
  organization?: string
  category?: ReferenceCategory
  /** Public professional profile (e.g. LinkedIn). */
  profileUrl?: string
  kind: FactKind
}

/** Two sides of the bridge, per the approved composition. */
export interface BridgeSide {
  id: 'people' | 'organization'
  name: string
  aspects: string[]
}

export interface ValueCluster {
  name: string
  strengths: string[]
  roleFamilies: string[]
  proofPointer: SectionId
}

export interface CaseStudy {
  name: string
  url?: string
  status: 'concept' | 'in-development' | 'live'
  problem: string
  idea: string
  product: string
  whyItMatters: string
  buildingNow: string[]
  vision: string
}

/** A narrative block used by story-driven sections. */
export interface StoryBlock {
  id: string
  heading?: string
  body: string
  kind: FactKind
}
