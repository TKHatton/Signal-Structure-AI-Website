import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest';
import BlogPage, { metadata as blogListMetadata } from '../app/blog/page';
import BlogPostPage, { generateMetadata, generateStaticParams } from '../app/blog/[slug]/page';
import sitemap from '../app/sitemap';

// LT's choice (2026-11-29): search engines may list the blog page and the
// Signal & Static posts. The five older posts stay hidden, but still open.
const BASE = 'https://signalstructure.ai';
const LISTED = [
  'what-is-aeo',
  'how-ai-decides-who-to-recommend',
  'describe-your-business-in-one-sentence',
];
const ISSUE_4 = 'how-to-write-an-answer-ai-can-quote';
const HIDDEN = [
  'zero-to-75-signal-score',
  'free-5-minute-ai-visibility-check',
  'five-things-ai-gets-wrong',
  'day-one-signal-score-zero',
  'what-is-a-signal-score',
];
const SUNDAY = new Date('2026-11-30T04:59:00Z'); // Sunday 11:59 PM Eastern
const MONDAY = new Date('2026-11-30T05:00:00Z'); // Monday midnight Eastern

const blogUrls = () =>
  sitemap().map((entry) => entry.url).filter((url) => url.startsWith(`${BASE}/blog`));
const postHtml = (slug: string) =>
  renderToStaticMarkup(createElement(BlogPostPage, { params: { slug } }));

describe('which blog pages search engines may list', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(SUNDAY);
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('allows the blog list', () => {
    expect(blogListMetadata.robots).toEqual({ index: true, follow: true });
  });

  it.each(LISTED)('allows %s and keeps its article details', async (slug) => {
    expect((await generateMetadata({ params: { slug } })).robots).toEqual({ index: true, follow: true });
    expect(postHtml(slug)).toContain('"@type":"BlogPosting"');
  });

  it.each(HIDDEN)('hides %s, drops its article details, and it still opens', async (slug) => {
    expect((await generateMetadata({ params: { slug } })).robots).toEqual({ index: false, follow: false });
    expect(await generateStaticParams()).toContainEqual({ slug });
    const html = postHtml(slug);
    expect(html).toContain('What to Do Next');
    expect(html).not.toContain('application/ld+json');
  });

  it('puts only the blog list and the listed posts in the sitemap', () => {
    expect(blogUrls().sort()).toEqual(
      [`${BASE}/blog`, ...LISTED.map((slug) => `${BASE}/blog/${slug}`)].sort()
    );
  });

  it('keeps issue 4 out of the sitemap until its date, then adds it', async () => {
    expect(blogUrls()).not.toContain(`${BASE}/blog/${ISSUE_4}`);
    vi.setSystemTime(MONDAY);
    expect(blogUrls()).toContain(`${BASE}/blog/${ISSUE_4}`);
    expect((await generateMetadata({ params: { slug: ISSUE_4 } })).robots).toEqual({
      index: true,
      follow: true,
    });
    expect(blogUrls()).toHaveLength(LISTED.length + 2);
  });

  it('gives each post in the sitemap its own date', () => {
    const entry = sitemap().find((e) => e.url === `${BASE}/blog/what-is-aeo`);
    expect(entry?.lastModified).toEqual(new Date('2026-11-09'));
  });

  it('keeps hidden posts on the blog list, with links search engines are asked not to follow', () => {
    const links = renderToStaticMarkup(createElement(BlogPage)).match(/<a [^>]*>/g) ?? [];
    const linkTo = (slug: string) => links.find((a) => a.includes(`href="/blog/${slug}"`));
    for (const slug of HIDDEN) expect(linkTo(slug), slug).toContain('rel="nofollow"');
    for (const slug of LISTED) {
      expect(linkTo(slug), slug).toBeDefined();
      expect(linkTo(slug), slug).not.toContain('nofollow');
    }
  });

  it('leaves the hidden posts out of llms.txt', () => {
    const text = readFileSync(join(process.cwd(), 'app/llms.txt/route.ts'), 'utf8');
    for (const slug of HIDDEN) expect(text).not.toContain(slug);
  });
});
