// Rebuilds the site early every Monday so that week's blog post shows up on time.
// Posts stay hidden until a build on or after their date (see isPublished).
// Netlify runs this on schedule; GitHub's Monday workflow often runs hours late.
export default async function mondayRebuild(): Promise<void> {
  const hook = process.env.MONDAY_BUILD_HOOK;
  if (!hook) throw new Error('MONDAY_BUILD_HOOK is not set, so nothing was rebuilt.');
  const res = await fetch(hook, { method: 'POST' });
  if (!res.ok) throw new Error(`The rebuild request failed with status ${res.status}.`);
}

// 05:05 UTC Monday is just after midnight Eastern (1:05 AM during daylight time).
export const config = { schedule: '5 5 * * 1' };
