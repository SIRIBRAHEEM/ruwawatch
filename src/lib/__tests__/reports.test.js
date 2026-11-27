import { describe, it, expect } from 'vitest';
import { validateReport, makeReport, typeMeta, timeAgo, SEED_REPORTS } from '../reports.js';
import { checklistProgress, CHECKLIST_ITEMS } from '../checklist.js';

describe('validateReport', () => {
  it('accepts a complete report', () => {
    const res = validateReport({
      community: 'Ganaja, Lokoja',
      type: 'rising-water',
      details: 'Water has covered the footpath near the school.',
    });
    expect(res.ok).toBe(true);
  });

  it('rejects missing community', () => {
    const res = validateReport({ community: '', type: 'rising-water', details: 'Water is rising fast here.' });
    expect(res.ok).toBe(false);
    expect(res.errors.community).toBeTruthy();
  });

  it('rejects unknown type and short details', () => {
    const res = validateReport({ community: 'Bida', type: 'nope', details: 'short' });
    expect(res.ok).toBe(false);
    expect(res.errors.type).toBeTruthy();
    expect(res.errors.details).toBeTruthy();
  });

  it('rejects overly long details', () => {
    const res = validateReport({
      community: 'Bida',
      type: 'street-flood',
      details: 'x'.repeat(401),
    });
    expect(res.ok).toBe(false);
  });
});

describe('makeReport', () => {
  it('trims fields and derives severity from type', () => {
    const r = makeReport(
      { community: '  Bida  ', type: 'house-flood', details: '  Water entered two houses.  ' },
      new Date('2026-11-27T10:00:00.000Z'),
    );
    expect(r.community).toBe('Bida');
    expect(r.details).toBe('Water entered two houses.');
    expect(r.severity).toBe('high');
    expect(r.mine).toBe(true);
  });

  it('typeMeta falls back safely', () => {
    expect(typeMeta('rising-water').severity).toBe('high');
    expect(typeMeta('unknown').id).toBe('rising-water');
  });

  it('seed reports are well formed', () => {
    for (const r of SEED_REPORTS) {
      expect(r.community.length).toBeGreaterThan(2);
      expect(['low', 'medium', 'high']).toContain(r.severity);
    }
  });
});

describe('timeAgo', () => {
  const now = new Date('2026-11-27T12:00:00.000Z');
  it('formats minutes, hours and days', () => {
    expect(timeAgo('2026-11-27T11:59:30.000Z', now)).toBe('just now');
    expect(timeAgo('2026-11-27T11:30:00.000Z', now)).toBe('30 min ago');
    expect(timeAgo('2026-11-27T09:00:00.000Z', now)).toBe('3 hr ago');
    expect(timeAgo('2026-11-25T12:00:00.000Z', now)).toBe('2 days ago');
  });
});

describe('checklistProgress', () => {
  it('counts done items', () => {
    const p = checklistProgress(['documents', 'water', 'food']);
    expect(p.done).toBe(3);
    expect(p.total).toBe(CHECKLIST_ITEMS.length);
    expect(p.pct).toBe(30);
  });

  it('full checklist is 100 percent', () => {
    const all = CHECKLIST_ITEMS.map((i) => i.id);
    expect(checklistProgress(all).pct).toBe(100);
  });

  it('ignores unknown ids', () => {
    expect(checklistProgress(['nope']).done).toBe(0);
  });
});
