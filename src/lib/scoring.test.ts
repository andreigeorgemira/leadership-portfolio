import { describe, expect, test } from 'vitest';
import { averageOf, CLQ_DIMENSIONS, positionOnScale, scoreClq } from './scoring';
import { clqAnswers, clqReportedTotals, traitRatings } from '../data/questionnaires';

describe('scoreClq', () => {
  test('start-of-course answers add up to the totals written on the questionnaire', () => {
    // Arrange
    const answers = clqAnswers.start;

    // Act
    const totals = scoreClq(answers);

    // Assert
    expect(totals).toEqual(clqReportedTotals.start);
  });

  test('end-of-course answers add up to the totals written on the questionnaire', () => {
    const totals = scoreClq(clqAnswers.end);

    expect(totals).toEqual(clqReportedTotals.end);
  });

  test('every one of the 24 items belongs to exactly one dimension', () => {
    const items = CLQ_DIMENSIONS.flatMap((dimension) => dimension.items).sort((a, b) => a - b);

    expect(items).toEqual(Array.from({ length: 24 }, (_, index) => index + 1));
  });

  test('throws when the answer sheet does not have 24 answers', () => {
    const tooShort = clqAnswers.start.slice(0, 23);

    expect(() => scoreClq(tooShort)).toThrow('Expected 24 answers, received 23');
  });

  test('throws when an answer is outside the 1–5 Likert scale', () => {
    const outOfRange = clqAnswers.start.map((answer, index) => (index === 4 ? 6 : answer));

    expect(() => scoreClq(outOfRange)).toThrow('Answer to item 5 must be an integer from 1 to 5, received 6');
  });
});

describe('averageOf', () => {
  test('returns the mean of the raters’ scores', () => {
    expect(averageOf([4, 5])).toBe(4.5);
    expect(averageOf([3, 1])).toBe(2);
  });

  test('throws when there is nothing to average', () => {
    expect(() => averageOf([])).toThrow('Cannot average an empty list of ratings');
  });

  test('others rated Paula higher than she rated herself in most traits', () => {
    const higher = traitRatings.filter((trait) => averageOf(trait.raters) > trait.self);

    expect(higher.length).toBeGreaterThan(traitRatings.length / 2);
  });

  test('every trait has at least one external rater', () => {
    expect(traitRatings.every((trait) => trait.raters.length > 0)).toBe(true);
  });
});

describe('positionOnScale', () => {
  test('maps the scale bounds to 0% and 100%', () => {
    expect(positionOnScale(4, 4, 20)).toBe(0);
    expect(positionOnScale(20, 4, 20)).toBe(100);
  });

  test('maps an inner value proportionally', () => {
    expect(positionOnScale(12, 4, 20)).toBe(50);
  });

  test('clamps values outside the scale', () => {
    expect(positionOnScale(25, 4, 20)).toBe(100);
    expect(positionOnScale(0, 4, 20)).toBe(0);
  });

  test('throws when the scale is empty', () => {
    expect(() => positionOnScale(3, 5, 5)).toThrow('Scale maximum must be greater than its minimum');
  });
});
