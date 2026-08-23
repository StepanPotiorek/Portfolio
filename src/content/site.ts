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
   * 739 59 must ALWAYS accompany "Střítež". Never display a street address.
   */
  location: 'Střítež, 739 59, Czech Republic',

  /** Contact channels — awaiting decision, rendered nowhere while null. */
  links: {
    email: null,
    linkedin: null,
  },
} as const

/**
 * The eight movements, in visitor order.
 * Depth architecture beneath them: GOD → IDENTITY → VALUES → PEOPLE → WORK →
 * COORDINATION → BUILDING → FUTURE (descent to bedrock, then ascent).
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
