import type { ImageMetadata } from 'astro';
import clqStart1 from '../assets/evidence/clq-start-1.png';
import clqStart2 from '../assets/evidence/clq-start-2.png';
import clqStart3 from '../assets/evidence/clq-start-3.png';
import clqStartScores from '../assets/evidence/clq-start-scores.png';
import clqEnd1 from '../assets/evidence/clq-end-1.png';
import clqEndScores from '../assets/evidence/clq-end-scores.png';
import ltq1 from '../assets/evidence/ltq-1.png';
import ltq2 from '../assets/evidence/ltq-2.png';
import viaTop from '../assets/evidence/via-top.png';
import viaMiddle from '../assets/evidence/via-middle.png';
import viaMiddle2 from '../assets/evidence/via-middle-2.png';
import high5 from '../assets/evidence/high5.png';

export interface EvidenceItem {
  readonly image: ImageMetadata;
  readonly caption: string;
  readonly alt: string;
}

export interface EvidenceGroup {
  readonly title: string;
  readonly items: readonly EvidenceItem[];
}

export const evidenceGroups: readonly EvidenceGroup[] = [
  {
    title: 'Conceptualising Leadership Questionnaire, start of course',
    items: [
      { image: clqStart1, caption: 'Items 1–8', alt: 'Answer sheet for items 1 to 8, with answers underlined by hand.' },
      { image: clqStart2, caption: 'Items 9–21', alt: 'Answer sheet for items 9 to 21, with answers underlined by hand.' },
      { image: clqStart3, caption: 'Items 22–24', alt: 'Answer sheet for items 22 to 24, with answers underlined by hand.' },
      {
        image: clqStartScores,
        caption: 'Scores',
        alt: 'Scoring sheet: trait 15, ability 13, skill 18, behavior 12, relationship 15, process 14.',
      },
    ],
  },
  {
    title: 'Conceptualising Leadership Questionnaire, end of course',
    items: [
      { image: clqEnd1, caption: 'Items 1–21', alt: 'Answer sheet for items 1 to 21, completed at the end of the course.' },
      {
        image: clqEndScores,
        caption: 'Items 22–24 and scores',
        alt: 'Scoring sheet: trait 20, ability 13, skill 17, behavior 12, relationship 17, process 17.',
      },
    ],
  },
  {
    title: 'Leadership Traits Questionnaire',
    items: [
      { image: ltq1, caption: 'Traits 1–6', alt: 'Traits chart with two raters, their average and my self-rating for traits 1 to 6.' },
      { image: ltq2, caption: 'Traits 7–14', alt: 'Traits chart with two raters, their average and my self-rating for traits 7 to 14.' },
    ],
  },
  {
    title: 'Strengths',
    items: [
      { image: viaTop, caption: 'VIA, top strengths', alt: 'VIA results: love, humor, kindness as top strengths.' },
      { image: viaMiddle, caption: 'VIA, strengths 4–8', alt: 'VIA results: judgement and curiosity complete the top five.' },
      { image: viaMiddle2, caption: 'VIA, strengths 9–14', alt: 'VIA results, middle strengths 9 to 14.' },
      {
        image: high5,
        caption: 'HIGH5 results',
        alt: 'HIGH5 results: Time Keeper, Winner, Catalyst, Empathizer and Deliverer.',
      },
    ],
  },
];
