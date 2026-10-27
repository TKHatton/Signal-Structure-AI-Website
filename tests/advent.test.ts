import { describe, it, expect } from 'vitest';
import { ADVENT_DAYS, unlockDate, isDoorOpen } from '@/lib/advent';

describe('advent calendar data', () => {
  it('has exactly 12 days, numbered 1 to 12 in order', () => {
    expect(ADVENT_DAYS.map((d) => d.day)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  });

  it('gives every day a title, a tip and a link', () => {
    for (const d of ADVENT_DAYS) {
      expect(d.title.length).toBeGreaterThan(3);
      expect(d.tip.length).toBeGreaterThan(20);
      expect(d.link.href).toMatch(/^(https:\/\/|\/)/);
      expect(d.link.label.length).toBeGreaterThan(2);
    }
  });

  it('ends on the Signal Score offer', () => {
    expect(ADVENT_DAYS[11].link.href).toContain('/signal-score-report');
  });

  it('uses no em dashes in any visitor-facing words', () => {
    const text = ADVENT_DAYS.map((d) => d.title + d.tip + d.link.label).join(' ');
    expect(text).not.toContain('—');
  });
});

describe('door unlocking', () => {
  it('unlocks day N at local midnight on December N, 2026', () => {
    const d = unlockDate(5);
    expect([d.getFullYear(), d.getMonth(), d.getDate(), d.getHours()]).toEqual([2026, 11, 5, 0]);
  });

  it('keeps a door shut the moment before its day', () => {
    expect(isDoorOpen(3, new Date(2026, 11, 2, 23, 59, 59))).toBe(false);
  });

  it('opens a door on its day and keeps it open after', () => {
    expect(isDoorOpen(3, new Date(2026, 11, 3, 0, 0, 0))).toBe(true);
    expect(isDoorOpen(3, new Date(2027, 0, 15))).toBe(true);
  });

  it('keeps every door shut in October', () => {
    const oct = new Date(2026, 9, 27);
    expect(ADVENT_DAYS.some((d) => isDoorOpen(d.day, oct))).toBe(false);
  });

  it('opens every door when preview is on', () => {
    const oct = new Date(2026, 9, 27);
    expect(ADVENT_DAYS.every((d) => isDoorOpen(d.day, oct, true))).toBe(true);
  });
});
