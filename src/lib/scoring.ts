export type ClqDimensionKey = 'trait' | 'ability' | 'skill' | 'behavior' | 'relationship' | 'process';

export type ClqTotals = Record<ClqDimensionKey, number>;

export interface ClqDimension {
  readonly key: ClqDimensionKey;
  readonly label: string;
  /** 1-based item numbers summed for this dimension. */
  readonly items: readonly number[];
}

const CLQ_ITEM_COUNT = 24;
const LIKERT_MIN = 1;
const LIKERT_MAX = 5;

/** Scoring key of the Conceptualizing Leadership Questionnaire (Northouse, 2021, p. 22). */
export const CLQ_DIMENSIONS: readonly ClqDimension[] = [
  { key: 'trait', label: 'Trait', items: [1, 7, 13, 19] },
  { key: 'ability', label: 'Ability', items: [2, 8, 14, 20] },
  { key: 'skill', label: 'Skill', items: [3, 9, 15, 21] },
  { key: 'behavior', label: 'Behavior', items: [4, 10, 16, 22] },
  { key: 'relationship', label: 'Relationship', items: [5, 11, 17, 23] },
  { key: 'process', label: 'Process', items: [6, 12, 18, 24] },
];

/** Lowest and highest total a dimension can reach (4 items × 1…5). */
export const CLQ_SCALE = { min: 4, max: 20 } as const;

function assertValidAnswers(answers: readonly number[]): void {
  if (answers.length !== CLQ_ITEM_COUNT) {
    throw new Error(`Expected ${CLQ_ITEM_COUNT} answers, received ${answers.length}`);
  }
  answers.forEach((answer, index) => {
    if (!Number.isInteger(answer) || answer < LIKERT_MIN || answer > LIKERT_MAX) {
      throw new Error(
        `Answer to item ${index + 1} must be an integer from ${LIKERT_MIN} to ${LIKERT_MAX}, received ${answer}`,
      );
    }
  });
}

export function scoreClq(answers: readonly number[]): ClqTotals {
  assertValidAnswers(answers);
  const entries = CLQ_DIMENSIONS.map((dimension) => [
    dimension.key,
    dimension.items.reduce((sum, item) => sum + answers[item - 1], 0),
  ]);
  return Object.fromEntries(entries) as ClqTotals;
}

export function averageOf(values: readonly number[]): number {
  if (values.length === 0) {
    throw new Error('Cannot average an empty list of ratings');
  }
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

/** Percentage (0–100) of `value` along a [min, max] axis, clamped to the axis. */
export function positionOnScale(value: number, min: number, max: number): number {
  if (max <= min) {
    throw new Error('Scale maximum must be greater than its minimum');
  }
  const ratio = (value - min) / (max - min);
  return Math.min(100, Math.max(0, ratio * 100));
}
