import { describe, expect, test } from 'vitest';
import { CHAPTER_IDS } from './chapters';
import { chapterParts, type Paragraph, type Part } from './portfolio';

const allParts: readonly Part[] = CHAPTER_IDS.flatMap((id) => chapterParts[id]);
const textOf = (paragraph: Paragraph): string => (typeof paragraph === 'string' ? paragraph : paragraph.text);

describe('portfolio content', () => {
  test('every chapter has content, in the same order as the chapter list', () => {
    expect(Object.keys(chapterParts)).toEqual([...CHAPTER_IDS]);
    CHAPTER_IDS.forEach((id) => expect(chapterParts[id].length).toBeGreaterThan(0));
  });

  test('every question has a non-empty answer', () => {
    const questions = allParts.filter((part) => part.kind === 'qa');

    questions.forEach((part) => {
      expect(part.question.trim()).not.toBe('');
      expect(part.answer.length).toBeGreaterThan(0);
      part.answer.forEach((paragraph) => expect(textOf(paragraph).trim()).not.toBe(''));
    });
  });

  test('no question appears twice', () => {
    const questions = allParts.flatMap((part) => (part.kind === 'qa' ? [part.question] : []));

    expect(new Set(questions).size).toBe(questions.length);
  });

  test('each chart appears exactly once', () => {
    const figures = allParts.flatMap((part) => (part.kind === 'figure' ? [part.figure] : []));

    expect([...figures].sort()).toEqual(['belbin', 'clq-change', 'clq-start', 'goleman', 'ltq', 'strengths']);
  });

  test('text has no leftover line-break hyphens from the PDF', () => {
    const texts = allParts.flatMap((part) => {
      if (part.kind === 'qa') return [part.question, ...part.answer.map(textOf)];
      if (part.kind === 'answer') return part.answer.map(textOf);
      if (part.kind === 'prompt') return [part.text ?? '', ...(part.bullets ?? [])];
      return [];
    });

    texts.forEach((text) => expect(text).not.toMatch(/\w- \w/));
  });
});
