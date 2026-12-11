import type { ImageMetadata } from 'astro';
import { findEvidence, type FoundItem } from '../lib/evidence';
import clqStart1 from '../assets/evidence/clq-start-1.png';
import clqStart2 from '../assets/evidence/clq-start-2.png';
import clqStart3 from '../assets/evidence/clq-start-3.png';
import clqStartScores from '../assets/evidence/clq-start-scores.png';
import clqEnd1 from '../assets/evidence/clq-end-1.png';
import clqEndScores from '../assets/evidence/clq-end-scores.png';
import ltq1 from '../assets/evidence/ltq-1.png';
import ltq2 from '../assets/evidence/ltq-2.png';
import viaTopStrength from '../assets/evidence/via-top-strength.png';
import viaTop from '../assets/evidence/via-top.png';
import viaMiddle from '../assets/evidence/via-middle.png';
import viaMiddle2 from '../assets/evidence/via-middle-2.png';
import via15to20 from '../assets/evidence/via-15-20.png';
import via21to24 from '../assets/evidence/via-21-24.png';
import high5 from '../assets/evidence/high5.png';
import goleman from '../assets/evidence/goleman.png';
import belbinScores from '../assets/evidence/belbin-scores.webp';
import belbinChart from '../assets/evidence/belbin-chart.webp';

export interface EvidenceItem {
  readonly id: string;
  readonly image: ImageMetadata;
  readonly caption: string;
  readonly alt: string;
}

export interface EvidenceGroup {
  readonly title: string;
  readonly items: readonly EvidenceItem[];
}

/** The images of the portfolio PDF in the order they appear in it, then the Belbin results. */
export const evidenceGroups: readonly EvidenceGroup[] = [
  {
    title: 'Conceptualising Leadership Questionnaire, beginning of the course',
    items: [
      { id: 'clq-start-1', image: clqStart1, caption: 'items 1–8', alt: 'Answer sheet for items 1 to 8, with answers underlined by hand.' },
      { id: 'clq-start-2', image: clqStart2, caption: 'items 9–21', alt: 'Answer sheet for items 9 to 21, with answers underlined by hand.' },
      { id: 'clq-start-3', image: clqStart3, caption: 'items 22–24', alt: 'Answer sheet for items 22 to 24, with answers underlined by hand.' },
      {
        id: 'clq-start-scores',
        image: clqStartScores,
        caption: 'total scores',
        alt: 'Scoring sheet: trait 15, ability 13, skill 18, behavior 12, relationship 15, process 14.',
      },
    ],
  },
  {
    title: 'Conceptualising Leadership Questionnaire, end of the course',
    items: [
      { id: 'clq-end-1', image: clqEnd1, caption: 'items 1–21', alt: 'Answer sheet for items 1 to 21, completed at the end of the course.' },
      {
        id: 'clq-end-scores',
        image: clqEndScores,
        caption: 'items 22–24 and total scores',
        alt: 'Scoring sheet: trait 20, ability 13, skill 17, behavior 12, relationship 17, process 17.',
      },
    ],
  },
  {
    title: 'Leadership Traits Questionnaire',
    items: [
      { id: 'ltq-1', image: ltq1, caption: 'traits 1–6', alt: 'Traits chart with two raters, their average and my self-rating for traits 1 to 6.' },
      { id: 'ltq-2', image: ltq2, caption: 'traits 7–14', alt: 'Traits chart with two raters, their average and my self-rating for traits 7 to 14.' },
    ],
  },
  {
    title: 'VIA Character Strengths survey',
    items: [
      { id: 'via-top-strength', image: viaTopStrength, caption: 'top strength', alt: 'VIA results page: my top strength is love (Amor).' },
      { id: 'via-top', image: viaTop, caption: 'strengths 1–3', alt: 'VIA results: love, humor and kindness as top strengths.' },
      { id: 'via-middle', image: viaMiddle, caption: 'strengths 4–8', alt: 'VIA results: judgement and curiosity complete the top five, followed by strengths 6 to 8.' },
      { id: 'via-middle-2', image: viaMiddle2, caption: 'strengths 9–14', alt: 'VIA results, middle strengths 9 to 14.' },
      { id: 'via-15-20', image: via15to20, caption: 'strengths 15–20', alt: 'VIA results, strengths 15 to 20.' },
      { id: 'via-21-24', image: via21to24, caption: 'strengths 21–24', alt: 'VIA results, lesser strengths 21 to 24.' },
    ],
  },
  {
    title: 'HIGH5 Strengths test',
    items: [
      {
        id: 'high5',
        image: high5,
        caption: 'My reports',
        alt: 'HIGH5 results: Time Keeper, Winner, Catalyst, Empathizer and Deliverer.',
      },
    ],
  },
  {
    title: 'Goleman Leadership Style Questionnaire',
    items: [
      {
        id: 'goleman',
        image: goleman,
        caption: 'scoring table',
        alt: 'Scoring table filled in by hand. Totals: coercive 14, pacesetting 16, democratic 18, coaching 16, affiliative 16, authoritative 15.',
      },
    ],
  },
  {
    title: 'Belbin Self-Perception Inventory',
    items: [
      {
        id: 'belbin-scores',
        image: belbinScores,
        caption: 'section totals and roles',
        alt: 'Points per section and role totals: Implementor 9, Coordinator 7, Shaper 11, Plant 0, Resource Investigator 9, Monitor Evaluator 7, Team Worker 8, Complete Finisher 10, Specialist 9.',
      },
      {
        id: 'belbin-chart',
        image: belbinChart,
        caption: 'Your Personal Role Inventory',
        alt: 'Radar chart of the nine team roles, with Shaper and Complete Finisher reaching furthest.',
      },
    ],
  },
];

export function evidenceById(id: string): FoundItem<EvidenceItem> {
  return findEvidence(evidenceGroups, id);
}
