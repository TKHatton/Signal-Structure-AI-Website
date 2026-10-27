// 12 Days of Signal: the December 2026 lighthouse advent calendar.
// Each door opens at local midnight on its December date.
// To add a video later, set videoUrl on that day.

export interface AdventDay {
  day: number;
  title: string;
  tip: string;
  link: { label: string; href: string };
  videoUrl?: string;
}

export const ADVENT_YEAR = 2026;

export const ADVENT_DAYS: AdventDay[] = [
  {
    day: 1,
    title: 'Your one clear sentence',
    tip: 'Write what you do in one sentence: who you help, and what you help them do. Paste it into your favorite AI tool and ask, "Based only on this, what do I do, and who should hire me?" If it gets it wrong, cut words and try again.',
    link: { label: 'Why clear words matter to AI', href: '/why-this-matters' },
  },
  {
    day: 2,
    title: 'Your About page',
    tip: 'AI reads your About page to learn who you are. Put your one clear sentence in the first line, then your name, your city and who you serve. Save the story for the second paragraph.',
    link: { label: 'See how AI reads a website', href: '/how-it-works' },
  },
  {
    day: 3,
    title: 'Your LinkedIn headline',
    tip: 'Your headline is often the first thing AI quotes about you. Swap a job title for the result you deliver. "Helping small law firms get found by AI" beats "Founder and CEO."',
    link: { label: 'More free resources', href: '/resources' },
  },
  {
    day: 4,
    title: 'The first line of your website',
    tip: 'Open your home page. Does the very first line say what you do, or is it a slogan? AI gives the top of the page the most weight. Make it plain and specific.',
    link: { label: 'Our approach', href: '/our-approach' },
  },
  {
    day: 5,
    title: 'Same name everywhere',
    tip: 'Check your business name on your website, LinkedIn, Google and directories. If one says "Co." and another says "Company," AI may think they are two businesses. Pick one and use it everywhere.',
    link: { label: 'How AI decides who you are', href: '/how-it-works' },
  },
  {
    day: 6,
    title: 'Answer the questions people ask',
    tip: 'Write down five questions customers ask you before they buy. Answer each in two or three plain sentences on your website. AI loves a clear question with a clear answer.',
    link: { label: 'See an FAQ done well', href: '/faq' },
  },
  {
    day: 7,
    title: 'Reviews in their own words',
    tip: 'Ask two happy clients for a review that names what you did for them. "She rebuilt our booking system" tells AI far more than "Great to work with!"',
    link: { label: 'More free resources', href: '/resources' },
  },
  {
    day: 8,
    title: 'Name your services clearly',
    tip: 'Clever names confuse AI. Next to every creative service name, add the plain words someone would type: "Spark Session (a one-hour website review)."',
    link: { label: 'See how we name ours', href: '/services' },
  },
  {
    day: 9,
    title: 'Say where you work',
    tip: 'When someone asks AI for help "near me," it looks for a place. Put your city or region, or "serving clients worldwide," on your website and profiles.',
    link: { label: 'Why this matters', href: '/why-this-matters' },
  },
  {
    day: 10,
    title: 'Show your proof',
    tip: 'AI repeats facts it can find. Add one or two real results with numbers: "Cut onboarding time from two weeks to three days." Proof is easier to repeat than praise.',
    link: { label: 'Read the blog', href: '/blog' },
  },
  {
    day: 11,
    title: 'Ask AI about yourself',
    tip: 'Open two different AI tools and ask each, "What do you know about [your name or business]?" Write down what is right, what is wrong and what is missing. That list is your plan for the new year.',
    link: { label: 'How AI finds businesses', href: '/how-it-works' },
  },
  {
    day: 12,
    title: 'Your gift: a Signal Score',
    tip: 'You have done the work. Now see the full picture. A Signal Score checks how ChatGPT, Claude, Gemini, Perplexity and Copilot describe your business, and shows you what to fix first. Half off for the 12 Days of Signal.',
    link: { label: 'Get your Signal Score', href: '/signal-score-report' },
  },
];

export function unlockDate(day: number): Date {
  return new Date(ADVENT_YEAR, 11, day, 0, 0, 0);
}

export function isDoorOpen(day: number, now: Date, preview = false): boolean {
  if (preview) return true;
  return now.getTime() >= unlockDate(day).getTime();
}
