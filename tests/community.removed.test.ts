import { readFileSync, readdirSync } from 'node:fs';
import { join, sep } from 'node:path';
import { describe, it, expect } from 'vitest';
import { blogPosts } from '../lib/blog-posts';

// There is no community to join. The old pages stay in the repo so this can be
// undone, but visitors are redirected before they can open one.
const OLD_PAGES = ['services', 'client-knowledge', 'how-it-works', 'our-approach'];
const nextConfig = require('../next.config.js');

function filesIn(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return filesIn(path);
    return /\.tsx?$/.test(entry.name) ? [path] : [];
  });
}

describe('community removed from the site', () => {
  it('no page a visitor can open links to Skool or invites people to join', () => {
    const app = join(process.cwd(), 'app');
    const files = [...filesIn(app), ...filesIn(join(process.cwd(), 'components'))].filter(
      (file) => !OLD_PAGES.some((page) => file.startsWith(join(app, page) + sep))
    );
    expect(files.length).toBeGreaterThan(20);
    for (const file of files) {
      const text = readFileSync(file, 'utf8').replace(/\s+/g, ' ');
      expect(text, file).not.toMatch(/skool|join the community|this is your community/i);
    }
  });

  it('no blog post mentions Skool or joining the community', () => {
    expect(JSON.stringify(blogPosts)).not.toMatch(/skool|join the community/i);
  });

  it('every blog post button has its own label and skips the retired links', () => {
    for (const post of blogPosts) {
      expect(post.cta.buttonLabel?.trim(), post.slug).toBeTruthy();
      expect(post.cta.href, post.slug).not.toBe('/signal-score');
      expect(OLD_PAGES.map((page) => `/${page}`), post.slug).not.toContain(post.cta.href);
    }
  });

  it.each([
    'five-things-ai-gets-wrong',
    'day-one-signal-score-zero',
    'what-is-a-signal-score',
  ])('%s sends its button to the Signal Score page', (slug) => {
    const post = blogPosts.find((p) => p.slug === slug);
    expect(post?.cta.href).toBe('/signal-score-report');
    expect(post?.cta.buttonLabel).toBe('Get Your Signal Score');
  });

  it.each(OLD_PAGES)('/%s sends visitors to the Services page, and can be undone', async (page) => {
    const redirects = await nextConfig.redirects();
    const rule = redirects.find((r: { source: string }) => r.source === `/${page}`);
    expect(rule).toMatchObject({ destination: '/signal-services', permanent: false });
  });

  it('no redirect points at one of the old pages', async () => {
    const redirects = await nextConfig.redirects();
    for (const rule of redirects) {
      expect(OLD_PAGES.map((page) => `/${page}`)).not.toContain(rule.destination);
    }
  });
});
