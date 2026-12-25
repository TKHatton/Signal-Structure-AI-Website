import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';

// The Q4 2026 quarterly report (October to December) lives in the Terms of Visibility section.
const SLUG = 'what-changed-in-the-fine-print-q4-2026';
const ROOT = path.resolve(__dirname, '..');
const read = (p: string) => readFileSync(path.join(ROOT, p), 'utf8');
const DIR = `app/terms-of-visibility/${SLUG}`;

describe('Terms of Visibility Q4 2026 report', () => {
  it('has a page under /terms-of-visibility', () => {
    expect(existsSync(path.join(ROOT, `${DIR}/page.tsx`))).toBe(true);
  });

  it('says plainly that it covers October to December, not the whole year', () => {
    const content = read(`${DIR}/content.ts`);
    expect(content).toContain('What Changed in the Fine Print: October to December 2026');
    expect(content).toContain('The fourth-quarter report.');
  });

  it('has no em dashes in the article text', () => {
    expect(read(`${DIR}/content.ts`)).not.toContain('\u2014');
  });

  it('has all five charts, each with a written picture description', async () => {
    const { ARTICLE } = await import(`../${DIR}/content`);
    const { CHART_SVG } = await import(`../${DIR}/charts`);
    for (const n of ['1', '2', '3', '4', '5']) {
      expect(CHART_SVG[n], `chart ${n}`).toMatch(/^<svg/);
      expect(ARTICLE.charts[n].description.length, `chart ${n} description`).toBeGreaterThan(80);
    }
    const used = JSON.stringify([ARTICLE.intro, ARTICLE.sections]).match(/"type":"chart"/g) ?? [];
    expect(used.length).toBe(5);
  });

  it('every source link is https', () => {
    const content = read(`${DIR}/content.ts`);
    const urls = content.match(/https?:\/\/[^'"\s)]+/g) ?? [];
    expect(urls.length).toBeGreaterThan(10);
    for (const u of urls) expect(u, u).toMatch(/^https:\/\//);
  });

  it('is linked from the Terms of Visibility page', () => {
    expect(read('app/terms-of-visibility/page.tsx')).toContain(`/terms-of-visibility/${SLUG}`);
  });

  it('stays hidden until Sunday, December 27, 2026 (Eastern)', async () => {
    const { isPublished } = await import('../lib/blog-posts');
    expect(read(`${DIR}/page.tsx`)).toContain("const PUBLISHED = '2026-12-27'");
    expect(read(`${DIR}/page.tsx`)).toContain('isPublished({ date: PUBLISHED })');
    expect(isPublished({ date: '2026-12-27' }, new Date('2026-12-27T04:00:00Z'))).toBe(false);
    expect(isPublished({ date: '2026-12-27' }, new Date('2026-12-27T06:00:00Z'))).toBe(true);
  });

  it('is in the sitemap and in llms.txt', () => {
    expect(read('app/sitemap.ts')).toContain(`/terms-of-visibility/${SLUG}`);
    expect(read('app/llms.txt/route.ts')).toContain(`/terms-of-visibility/${SLUG}`);
  });
});
