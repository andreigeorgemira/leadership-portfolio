export const CHAPTER_IDS = [
  'understanding',
  'evolution',
  'leader-in-me',
  'projected',
  'context',
  'aspirational',
  'teams',
  'ethics',
  'me-as-a-leader',
] as const;

export type ChapterId = (typeof CHAPTER_IDS)[number];

export interface Chapter {
  readonly id: ChapterId;
  readonly number: number;
  /** The section heading as written in the PDF (section 2 has none, so it takes its opening words). */
  readonly title: string;
}

const TITLES: Readonly<Record<ChapterId, string>> = {
  understanding: 'Understanding of Leadership',
  evolution: 'At the end of this course',
  'leader-in-me': 'The Leader in Me',
  projected: 'The Projected Leader',
  context: 'The situation/context',
  aspirational: 'Visualizing Me as a Leader in the Future (The Aspirational Leader)',
  teams: 'Leading teams',
  ethics: 'Ethical leadership',
  'me-as-a-leader': 'Me as a leader',
};

export const chapters: readonly Chapter[] = CHAPTER_IDS.map((id, index) => ({
  id,
  number: index + 1,
  title: TITLES[id],
}));

export function chapterById(id: string): Chapter {
  const chapter = chapters.find((candidate) => candidate.id === id);
  if (!chapter) {
    throw new Error(`Unknown chapter id "${id}"`);
  }
  return chapter;
}

export function chapterNumberLabel(chapter: Chapter): string {
  return String(chapter.number).padStart(2, '0');
}
