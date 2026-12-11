export interface Chapter {
  readonly id: string;
  readonly number: number;
  readonly title: string;
  /** The question from the portfolio guide that the chapter answers. */
  readonly prompt: string;
}

export const chapters: readonly Chapter[] = [
  {
    id: 'understanding',
    number: 1,
    title: 'Understanding leadership',
    prompt: 'Who are the best and worst leaders I have met, who inspires me from afar, and what does that say about how I see leadership?',
  },
  {
    id: 'evolution',
    number: 2,
    title: 'How my view evolved',
    prompt: 'Completing the Conceptualising Leadership Questionnaire again at the end of the course: what changed?',
  },
  {
    id: 'leader-in-me',
    number: 3,
    title: 'The leader in me',
    prompt: 'My traits, strengths and style, and what they mean for becoming an effective leader.',
  },
  {
    id: 'projected',
    number: 4,
    title: 'The projected leader',
    prompt: 'How three people who know me well see me at my best, and how that compares with how I see myself.',
  },
  {
    id: 'context',
    number: 5,
    title: 'The situation',
    prompt: 'Which situations favour my emergence as a leader, and what followers I work best with.',
  },
  {
    id: 'aspirational',
    number: 6,
    title: 'The aspirational leader',
    prompt: 'My best possible self as a leader in the future, and the objectives that get me there.',
  },
  {
    id: 'teams',
    number: 7,
    title: 'Leading teams',
    prompt: 'My Belbin team roles and what I learned from leading a real group, conflict included.',
  },
  {
    id: 'ethics',
    number: 8,
    title: 'Ethical leadership',
    prompt: 'The values behind my leadership and how I would respond to a destructive leader.',
  },
  {
    id: 'me-as-a-leader',
    number: 9,
    title: 'Me as a leader',
    prompt: 'Everything above, in my own words.',
  },
];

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
