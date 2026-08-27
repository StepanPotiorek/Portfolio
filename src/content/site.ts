import type { Movement } from '../types/content'

export const site = {
  name: 'Štěpán Potiorek',
  firstName: 'Štěpán',
  role: 'People & Operations',
  essence:
    'I work in the space between people and organizations — making sure both sides are understood, supported, and able to succeed.',
  colophon: 'Built with faith, gratitude, and a desire to serve people well.',

  /**
   * Public location — several places share this name, so the postal code
   * 739 59 must ALWAYS accompany "Střítež". The visible text carries
   * NO house number; the full delivery address lives only in `detail`,
   * which feeds the Google Maps destination URL and is never decrypted to text.
   */
  location: {
    /** Visible, human label — house number deliberately absent. */
    visible: 'Střítež, 739 59, Czech Republic',
    /** Full destination for the external Google Maps link only. */
    detail: 'Střítež 234, 739 59, Czech Republic',
    mapsLabel: 'View on Google Maps',
  },

  /** Contact channels — awaiting decision, rendered nowhere while null. */
  links: {
    email: null,
    linkedin: null,
  },
} as const

/**
 * Depth architecture — the load-bearing order of the whole site.
 *
 *   JESUS CHRIST → identity → values → how I see people → how I serve →
 *   how I work → experience → what I build → where I go next
 *
 * Every movement draws its meaning from the layers above it. Faith is the
 * invisible foundation: expressed through language, values and structure —
 * never through religious decoration.
 */
export const movements: Movement[] = [
  { id: 'arrival', label: 'Arrival', question: 'Who am I?' },
  { id: 'bedrock', label: 'Bedrock', question: 'What do I believe?' },
  { id: 'conviction', label: 'Conviction', question: 'How does that shape how I treat people?' },
  { id: 'craft', label: 'Craft', question: 'How does that become my professional philosophy?' },
  { id: 'proof', label: 'Proof', question: 'What have I experienced?' },
  { id: 'building', label: 'Building', question: 'What have I built?' },
  { id: 'contribution', label: 'Contribution', question: 'Where can I create value?' },
  { id: 'horizon', label: 'Horizon', question: 'Where am I going?' },
]

/**
 * Minimal navigation — supports the story, never competes with it.
 * Items unlock (`enabled: true`) as their sections materialize,
 * so the header can never link to a dead anchor.
 */
export interface NavItem {
  label: string
  href: string
  enabled: boolean
}

export const navItems: NavItem[] = [
  { label: 'Story', href: '#who-i-am', enabled: true },
  { label: 'References', href: '#references', enabled: false },
  { label: 'Journey', href: '#proof', enabled: false },
  { label: 'Work', href: '#building', enabled: false },
  { label: 'Connect', href: '#horizon', enabled: false },
]
