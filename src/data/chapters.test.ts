import { describe, expect, test } from 'vitest';
import { chapterById, chapterNumberLabel, chapters } from './chapters';

describe('chapters', () => {
  test('covers the nine sections of the portfolio guide, numbered in order', () => {
    expect(chapters.map((chapter) => chapter.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  test('uses unique, URL-safe ids for anchors', () => {
    const ids = chapters.map((chapter) => chapter.id);

    expect(new Set(ids).size).toBe(ids.length);
    ids.forEach((id) => expect(id).toMatch(/^[a-z]+(-[a-z]+)*$/));
  });

  test('finds a chapter by id', () => {
    expect(chapterById('teams').title).toBe('Leading teams');
  });

  test('throws for an unknown id instead of rendering an empty section', () => {
    expect(() => chapterById('missing')).toThrow('Unknown chapter id "missing"');
  });

  test('pads chapter numbers to two digits', () => {
    expect(chapterNumberLabel(chapterById('understanding'))).toBe('01');
    expect(chapterNumberLabel(chapterById('me-as-a-leader'))).toBe('09');
  });
});
