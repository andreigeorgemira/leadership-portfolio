/**
 * Raw questionnaire results, transcribed from the scanned answer sheets
 * that are also shown in the "Evidence" section of the site.
 */
import type { ClqTotals } from '../lib/scoring';

/** Conceptualizing Leadership Questionnaire (Northouse, 2021): answers to items 1–24, in order. */
export const clqAnswers = {
  start: [4, 4, 5, 3, 4, 3, 3, 4, 4, 2, 4, 3, 5, 2, 5, 3, 4, 4, 3, 3, 4, 4, 3, 4],
  end: [5, 3, 5, 2, 4, 3, 5, 5, 2, 3, 5, 4, 5, 2, 5, 3, 5, 5, 5, 3, 5, 4, 3, 5],
} as const satisfies Record<'start' | 'end', readonly number[]>;

/** Totals as handwritten on each scoring sheet; tests check the answers add up to them. */
export const clqReportedTotals: Record<'start' | 'end', ClqTotals> = {
  start: { trait: 15, ability: 13, skill: 18, behavior: 12, relationship: 15, process: 14 },
  end: { trait: 20, ability: 13, skill: 17, behavior: 12, relationship: 17, process: 17 },
};

export interface TraitRating {
  readonly trait: string;
  /** Scores from the people who rated Paula (her boyfriend and her mother). */
  readonly raters: readonly number[];
  readonly self: number;
}

/** Leadership Traits Questionnaire, 1–5 scale. */
export const traitRatings: readonly TraitRating[] = [
  { trait: 'Articulate', raters: [4, 5], self: 3 },
  { trait: 'Perceptive', raters: [4, 5], self: 4 },
  { trait: 'Self-confident', raters: [3, 5], self: 3 },
  { trait: 'Self-assured', raters: [2, 3], self: 2 },
  { trait: 'Persistent', raters: [2, 5], self: 3 },
  { trait: 'Determined', raters: [3, 5], self: 3 },
  { trait: 'Trustworthy', raters: [4, 5], self: 3 },
  { trait: 'Dependable', raters: [4, 5], self: 4 },
  { trait: 'Friendly', raters: [5, 2], self: 4 },
  { trait: 'Outgoing', raters: [3, 3], self: 4 },
  { trait: 'Conscientious', raters: [3, 1], self: 4 },
  { trait: 'Diligent', raters: [5, 5], self: 4 },
  { trait: 'Sensitive', raters: [5, 3], self: 4 },
  { trait: 'Empathic', raters: [5, 3], self: 4 },
];

export type BelbinBand = 'prominent' | 'manageable' | 'least';

export interface BelbinRole {
  readonly role: string;
  readonly score: number;
  readonly band: BelbinBand;
}

/** Belbin Self-Perception Inventory. Bands follow the interpretation in section 7. */
export const belbinRoles: readonly BelbinRole[] = [
  { role: 'Shaper', score: 11, band: 'prominent' },
  { role: 'Completer Finisher', score: 10, band: 'prominent' },
  { role: 'Implementer', score: 9, band: 'manageable' },
  { role: 'Resource Investigator', score: 9, band: 'manageable' },
  { role: 'Specialist', score: 9, band: 'manageable' },
  { role: 'Team Worker', score: 8, band: 'manageable' },
  { role: 'Coordinator', score: 7, band: 'least' },
  { role: 'Monitor Evaluator', score: 7, band: 'least' },
  { role: 'Plant', score: 0, band: 'least' },
];

export interface RankedStrength {
  readonly name: string;
  readonly group: string;
  readonly description: string;
}

/** VIA Character Strengths survey, top five. */
export const viaTopStrengths: readonly RankedStrength[] = [
  { name: 'Love', group: 'Humanity', description: 'Valuing close relations with others, especially those where sharing and caring are reciprocated.' },
  { name: 'Humor', group: 'Transcendence', description: 'Liking to laugh and make people smile; using humour to connect and to lighten hard moments.' },
  { name: 'Kindness', group: 'Humanity', description: 'Being generous with others: helping, caring and doing favours with affection.' },
  { name: 'Judgement', group: 'Wisdom', description: 'Thinking things through from every side and changing my mind when the evidence changes.' },
  { name: 'Curiosity', group: 'Wisdom', description: 'Taking an interest in experiences for their own sake; exploring and discovering.' },
];

/** HIGH5 strengths test, top five. */
export const high5Strengths: readonly RankedStrength[] = [
  { name: 'Time Keeper', group: 'Doing', description: 'Plans, deadlines and getting things delivered on time.' },
  { name: 'Winner', group: 'Motivating', description: 'Driven to reach goals and to do well.' },
  { name: 'Catalyst', group: 'Motivating', description: 'Gets things moving and starts when others are still waiting.' },
  { name: 'Empathizer', group: 'Feeling', description: 'Picks up on how others feel and responds to it.' },
  { name: 'Deliverer', group: 'Doing', description: 'Keeps promises and follows through on commitments.' },
];
