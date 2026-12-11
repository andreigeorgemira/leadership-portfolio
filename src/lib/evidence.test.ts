import { describe, expect, test } from 'vitest';
import { evidenceLabel, findEvidence } from './evidence';

const groups = [
  { title: 'Leadership Traits Questionnaire', items: [{ id: 'ltq-1', caption: 'traits 1–6' }] },
  { title: 'HIGH5 Strengths test', items: [{ id: 'high5', caption: 'My reports' }] },
];

describe('findEvidence', () => {
  test('returns the item together with the group it belongs to', () => {
    const found = findEvidence(groups, 'high5');

    expect(found.item.caption).toBe('My reports');
    expect(found.group.title).toBe('HIGH5 Strengths test');
  });

  test('throws for an unknown id instead of rendering a broken link', () => {
    expect(() => findEvidence(groups, 'missing')).toThrow('Unknown evidence id "missing"');
  });
});

describe('evidenceLabel', () => {
  test('names the item by its group and caption', () => {
    expect(evidenceLabel(findEvidence(groups, 'ltq-1'))).toBe('Leadership Traits Questionnaire, traits 1–6');
  });
});
