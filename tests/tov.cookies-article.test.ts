import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';

// The cookies article (December 4, 2026) lives in the Terms of Visibility section.
const SLUG = 'who-benefits-when-you-click-accept';
const ROOT = path.resolve(__dirname, '..');
const read = (p: string) => readFileSync(path.join(ROOT, p), 'utf8');

describe('Terms of Visibility cookies article', () => {
  it('has a page under /terms-of-visibility', () => {
    expect(existsSync(path.join(ROOT, `app/terms-of-visibility/${SLUG}/page.tsx`))).toBe(true);
  });

  it('uses the agreed title and subtitle', () => {
    const content = read(`app/terms-of-visibility/${SLUG}/content.ts`);
    expect(content).toContain('Who Benefits When You Click Accept?');
    expect(content).toContain('What I found when I finally looked up what cookie banners are asking.');
  });

  it('has no em dashes in the article text', () => {
    const content = read(`app/terms-of-visibility/${SLUG}/content.ts`);
    expect(content).not.toContain('—');
  });

  it('every source link is https', () => {
    const content = read(`app/terms-of-visibility/${SLUG}/content.ts`);
    const urls = content.match(/https?:\/\/[^'"\s)]+/g) ?? [];
    expect(urls.length).toBeGreaterThan(5);
    for (const u of urls) expect(u, u).toMatch(/^https:\/\//);
  });

  it('is linked from the Terms of Visibility page', () => {
    expect(read('app/terms-of-visibility/page.tsx')).toContain(`/terms-of-visibility/${SLUG}`);
  });

  it('is in the sitemap and in llms.txt', () => {
    expect(read('app/sitemap.ts')).toContain(`/terms-of-visibility/${SLUG}`);
    expect(read('app/llms.txt/route.ts')).toContain(`/terms-of-visibility/${SLUG}`);
  });
});
