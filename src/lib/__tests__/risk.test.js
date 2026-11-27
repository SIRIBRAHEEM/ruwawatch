import { describe, it, expect } from 'vitest';
import { computeRiskScore, riskBand, recommendationsFor } from '../risk.js';

const worst = {
  distance: 'under100',
  elevation: 'below',
  housing: 'mud',
  drainage: 'blocked',
  history: 'often',
};

const safest = {
  distance: 'over1000',
  elevation: 'above',
  housing: 'raised',
  drainage: 'good',
  history: 'never',
};

describe('computeRiskScore', () => {
  it('worst case scores 100', () => {
    expect(computeRiskScore(worst)).toBe(100);
  });

  it('safest case scores low', () => {
    const score = computeRiskScore(safest);
    expect(score).toBeLessThan(20);
  });

  it('unknown answers score zero for that factor', () => {
    expect(computeRiskScore({})).toBe(0);
  });

  it('closer to the river means higher score', () => {
    const near = computeRiskScore({ ...safest, distance: 'under100' });
    const far = computeRiskScore(safest);
    expect(near).toBeGreaterThan(far);
  });
});

describe('riskBand', () => {
  it('bands follow the thresholds', () => {
    expect(riskBand(90)).toBe('very-high');
    expect(riskBand(75)).toBe('very-high');
    expect(riskBand(60)).toBe('high');
    expect(riskBand(40)).toBe('moderate');
    expect(riskBand(10)).toBe('low');
  });
});

describe('recommendationsFor', () => {
  it('gives drain advice when drainage is blocked', () => {
    const recs = recommendationsFor({ ...safest, drainage: 'blocked' }, 30);
    expect(recs.some((r) => r.toLowerCase().includes('drain'))).toBe(true);
  });

  it('warns mud houses to leave early', () => {
    const recs = recommendationsFor({ ...safest, housing: 'mud' }, 30);
    expect(recs.some((r) => r.toLowerCase().includes('mud'))).toBe(true);
  });

  it('always returns at least one recommendation', () => {
    expect(recommendationsFor(safest, 5).length).toBeGreaterThan(0);
  });
});
