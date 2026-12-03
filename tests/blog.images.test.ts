import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it, expect } from 'vitest';
import { blogPosts } from '../lib/blog-posts';

// Every picture in a post must exist, describe itself and have a spot in its section.
describe('blog post pictures', () => {
  const pictures = blogPosts.flatMap((post) =>
    post.sections.flatMap((section) =>
      section.image ? [{ slug: post.slug, section, image: section.image }] : []
    )
  );

  it('issue 4 has three pictures', () => {
    expect(
      pictures.filter((p) => p.slug === 'how-to-write-an-answer-ai-can-quote')
    ).toHaveLength(3);
  });

  it('issue 5 has two pictures', () => {
    expect(
      pictures.filter((p) => p.slug === 'what-proof-does-ai-repeat')
    ).toHaveLength(2);
  });

  it('issue 6 has two pictures', () => {
    expect(
      pictures.filter((p) => p.slug === 'does-your-business-name-match-everywhere')
    ).toHaveLength(2);
  });

  it('every picture file exists in the public folder', () => {
    for (const { image } of pictures) {
      expect(existsSync(join(process.cwd(), 'public', image.src)), image.src).toBe(true);
    }
  });

  it('every picture has alt text and sits after a paragraph in its section', () => {
    for (const { section, image } of pictures) {
      expect(image.alt.trim().length, image.src).toBeGreaterThan(20);
      expect(image.afterParagraph, image.src).toBeGreaterThanOrEqual(1);
      expect(image.afterParagraph, image.src).toBeLessThanOrEqual(section.paragraphs.length);
    }
  });
});
