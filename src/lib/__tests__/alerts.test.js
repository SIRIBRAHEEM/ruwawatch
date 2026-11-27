import { describe, it, expect } from 'vitest';
import { GAUGES, getGauge } from '../rivers.js';
import {
  levelStatus,
  statusRank,
  nextLevel,
  seedHistory,
  trendOf,
  pctToDanger,
  formatLevel,
} from '../alerts.js';

describe('gauges data', () => {
  it('has 8 stations with ordered thresholds', () => {
    expect(GAUGES).toHaveLength(8);
    for (const g of GAUGES) {
      expect(g.baseLevel).toBeLessThan(g.watchAt);
      expect(g.watchAt).toBeLessThan(g.warningAt);
      expect(g.warningAt).toBeLessThan(g.dangerAt);
    }
  });

  it('getGauge finds by id and returns null for unknown', () => {
    expect(getGauge('niger-lokoja').station).toBe('Lokoja');
    expect(getGauge('nope')).toBeNull();
  });
});

describe('levelStatus', () => {
  const g = getGauge('niger-lokoja');
  it('maps levels to the right band', () => {
    expect(levelStatus(g.baseLevel, g)).toBe('normal');
    expect(levelStatus(g.watchAt, g)).toBe('watch');
    expect(levelStatus(g.warningAt + 0.1, g)).toBe('warning');
    expect(levelStatus(g.dangerAt + 0.5, g)).toBe('danger');
  });

  it('statusRank increases with severity', () => {
    expect(statusRank('normal')).toBeLessThan(statusRank('watch'));
    expect(statusRank('watch')).toBeLessThan(statusRank('warning'));
    expect(statusRank('warning')).toBeLessThan(statusRank('danger'));
  });
});

describe('simulation', () => {
  const g = getGauge('benue-makurdi');

  it('nextLevel stays inside floor and ceiling', () => {
    let level = g.baseLevel;
    for (let i = 0; i < 500; i += 1) {
      level = nextLevel(level, g, Math.random, 0.05);
      expect(level).toBeGreaterThanOrEqual(g.baseLevel - 1.2);
      expect(level).toBeLessThanOrEqual(g.dangerAt + 0.9);
    }
  });

  it('rain boost pushes the level up', () => {
    const flat = () => 0.5; // zero noise
    const dry = nextLevel(g.baseLevel, g, flat, 0);
    const wet = nextLevel(g.baseLevel, g, flat, 0.3);
    expect(wet).toBeGreaterThan(dry);
  });

  it('seedHistory returns 24 points ending at base level', () => {
    const h = seedHistory(g);
    expect(h).toHaveLength(24);
    expect(h[h.length - 1]).toBe(g.baseLevel);
  });

  it('trendOf reads direction', () => {
    expect(trendOf([1, 1.1, 1.4])).toBe('rising');
    expect(trendOf([1.4, 1.2, 1.0])).toBe('falling');
    expect(trendOf([1, 1.05, 1.02])).toBe('steady');
    expect(trendOf([])).toBe('steady');
  });

  it('pctToDanger is clamped 0 to 100', () => {
    expect(pctToDanger(g.baseLevel - 5, g)).toBe(0);
    expect(pctToDanger(g.dangerAt + 5, g)).toBe(100);
    const mid = pctToDanger(g.watchAt, g);
    expect(mid).toBeGreaterThan(0);
    expect(mid).toBeLessThan(100);
  });

  it('formatLevel prints two decimals with unit', () => {
    expect(formatLevel(8.4)).toBe('8.40 m');
  });
});
