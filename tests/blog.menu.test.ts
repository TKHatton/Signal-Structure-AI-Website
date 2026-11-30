import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, expect } from 'vitest';
import Nav, { allLinks } from '../components/Nav';
import Footer from '../components/Footer';

// Visitors could only reach the blog through a link on the About page, so new
// posts looked like they had never gone live.
describe('visitors can find the blog', () => {
  it('the computer menu has a Blog tab', () => {
    const html = renderToStaticMarkup(createElement(Nav));
    expect(html).toMatch(/<a [^>]*href="\/blog"[^>]*>Blog/);
  });

  it('the phone menu has a Blog link', () => {
    expect(allLinks).toContainEqual({ href: '/blog', label: 'Blog' });
  });

  it('the footer has a Blog link', () => {
    const html = renderToStaticMarkup(createElement(Footer));
    expect(html).toMatch(/<a [^>]*href="\/blog"[^>]*>Blog/);
  });
});
