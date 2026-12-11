/**
 * Raw questionnaire results, transcribed from the scanned answer sheets
 * that are also shown in the "Annex" section of the site.
 */
import type { ClqTotals, GolemanTotals } from '../lib/scoring';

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
  /** The virtue (VIA) or domain (HIGH5) printed next to the strength in the results. */
  readonly group: string;
}

/** VIA Character Strengths survey, top five, named as in my answer in section 3. */
export const viaTopStrengths: readonly RankedStrength[] = [
  { name: 'Love', group: 'Humanity' },
  { name: 'Humor', group: 'Transcendence' },
  { name: 'Kindness', group: 'Humanity' },
  { name: 'Judgement', group: 'Wisdom' },
  { name: 'Curiosity', group: 'Wisdom' },
];

/** HIGH5 strengths test, top five, as listed under "My reports". */
export const high5Strengths: readonly RankedStrength[] = [
  { name: 'Time Keeper', group: 'Doing domain' },
  { name: 'Winner', group: 'Motivating domain' },
  { name: 'Catalyst', group: 'Motivating domain' },
  { name: 'Empathizer', group: 'Feeling domain' },
  { name: 'Deliverer', group: 'Doing domain' },
];

/**
 * Goleman Leadership Style Questionnaire: points written by hand next to items
 * 1–36 of the scoring table (page 8 of the portfolio), in item order.
 */
export const golemanAnswers: readonly number[] = [
  2, 1, 3, 2, 3, 2, 3, 3, 4, 1, 3, 3, 3, 2, 2, 3, 1, 2, 3, 3, 2, 3, 4, 3, 2, 3, 2, 2, 3, 3, 3, 3, 3, 4, 2, 4,
];

/** The TOTALS row as handwritten on the same table; tests check the items add up to it. */
export const golemanReportedTotals: GolemanTotals = {
  coercive: 14,
  pacesetting: 16,
  democratic: 18,
  coaching: 16,
  affiliative: 16,
  authoritative: 15,
};
