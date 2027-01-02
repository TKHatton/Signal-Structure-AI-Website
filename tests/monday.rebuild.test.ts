import { afterEach, describe, expect, it, vi } from 'vitest';
import mondayRebuild, { config } from '../netlify/functions/monday-rebuild';
import { isPublished } from '../lib/blog-posts';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('Monday rebuild', () => {
  it('asks Netlify for a new build', async () => {
    vi.stubEnv('MONDAY_BUILD_HOOK', 'https://example.test/hook');
    const post = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal('fetch', post);
    await mondayRebuild();
    expect(post).toHaveBeenCalledWith('https://example.test/hook', { method: 'POST' });
  });

  it('fails loudly when the hook is missing or refused', async () => {
    vi.stubEnv('MONDAY_BUILD_HOOK', '');
    await expect(mondayRebuild()).rejects.toThrow('not set');
    vi.stubEnv('MONDAY_BUILD_HOOK', 'https://example.test/hook');
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 404 }));
    await expect(mondayRebuild()).rejects.toThrow('404');
  });

  it('runs late enough that a Monday post counts as due, winter and summer', () => {
    expect(config.schedule).toBe('5 5 * * 1');
    for (const monday of ['2027-01-04', '2027-07-05']) {
      expect(isPublished({ date: monday }, new Date(`${monday}T05:05:00Z`))).toBe(true);
    }
  });
});
