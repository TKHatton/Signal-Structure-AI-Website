import Link from 'next/link';
import { Montserrat, Source_Serif_4 } from 'next/font/google';
import { withSocial } from '@/lib/seo';
import { ARTICLE, type Block } from './content';

// Terms of Visibility article, December 4, 2026. Same look as /terms-of-visibility:
// night blues plus streetlight gold, Montserrat, Source Serif 4 for the callouts.

const montserrat = Montserrat({
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  display: 'swap',
});

const serif = Source_Serif_4({
  weight: ['400'],
  subsets: ['latin'],
  display: 'swap',
});

const SLUG = 'who-benefits-when-you-click-accept';
const PATH = `/terms-of-visibility/${SLUG}`;
const PAGE_URL = `https://signalstructure.ai${PATH}`;
const DESCRIPTION =
  'Lenise Kenney looks up what cookie banners are asking: what a cookie is and why it was invented, what accept all and reject all give away, how the rules differ in the EU, California and the rest of the US, and one habit worth starting.';

export const metadata = withSocial({
  title: `${ARTICLE.title} What Cookie Banners Are Asking | Terms of Visibility`,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
});

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${PAGE_URL}#article`,
  headline: ARTICLE.title,
  alternativeHeadline: ARTICLE.subtitle,
  description: DESCRIPTION,
  about: ['cookie banners', 'browser cookies', 'third-party cookies', 'online privacy', 'Global Privacy Control'],
  inLanguage: 'en-US',
  isAccessibleForFree: true,
  datePublished: '2026-12-04',
  dateModified: '2026-12-04',
  url: PAGE_URL,
  mainEntityOfPage: PAGE_URL,
  author: { '@type': 'Person', name: 'Lenise Kenney', url: 'https://signalstructure.ai/about' },
  publisher: { '@type': 'Organization', name: 'Signal & Structure AI', url: 'https://signalstructure.ai' },
  isPartOf: { '@type': 'CreativeWorkSeries', name: 'Terms of Visibility', url: 'https://signalstructure.ai/terms-of-visibility' },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://signalstructure.ai' },
    { '@type': 'ListItem', position: 2, name: 'Terms of Visibility', item: 'https://signalstructure.ai/terms-of-visibility' },
    { '@type': 'ListItem', position: 3, name: ARTICLE.title, item: PAGE_URL },
  ],
};

// The site's global h1/h2 rule sets navy DM Serif Display; these classes override it for this dark page.
const heading = `${montserrat.className} font-black italic uppercase text-[#EEF0FA]`;
const paragraph = 'm-0 text-[19px] leading-[1.75] text-[#DDE1F5]';

const GRAPHIC_STYLE: Record<string, { bar: string; tag: string }> = {
  'European Union': { bar: 'bg-[#FFC61A]', tag: 'text-[#FFC61A]' },
  California: { bar: 'bg-[#9BA2D6]', tag: 'text-[#C5CAEC]' },
};

function renderBlock(block: Block, key: number) {
  if (block.type === 'p') {
    return (
      <p key={key} className={paragraph}>
        {block.text}
      </p>
    );
  }
  if (block.type === 'callout') {
    return (
      <figure key={key} className="m-0 my-2 bg-[#EEF0FA] text-[#161A3F] rounded-xl px-7 py-6 flex flex-col gap-4">
        <blockquote className={`${serif.className} m-0 text-[24px] leading-snug`}>{block.text}</blockquote>
        <div className="h-[3px] w-[120px] bg-[#FFC61A] rounded-sm" aria-hidden="true" />
      </figure>
    );
  }
  return (
    <div
      key={key}
      role="group"
      aria-label="How the rules differ by place"
      className="my-2 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4"
    >
      {block.columns.map((c) => {
        const style = GRAPHIC_STYLE[c.place] ?? { bar: 'bg-[#4A5190]', tag: 'text-[#9BA2D6]' };
        const [lead, ...more] = c.text.split('. ');
        return (
          <div key={c.place} className="bg-[#161A3F] border border-[#262C66] rounded-xl overflow-hidden flex flex-col">
            <div className={`h-[5px] ${style.bar}`} aria-hidden="true" />
            <div className="p-6 flex flex-col gap-2.5">
              <span className={`text-xs font-bold tracking-[0.12em] uppercase ${style.tag}`}>{c.place}</span>
              <span className="text-[22px] font-extrabold leading-tight text-[#EEF0FA]">
                {more.length ? `${lead}.` : lead}
              </span>
              {more.length > 0 && <span className="text-[15px] leading-relaxed text-[#C5CAEC]">{more.join('. ')}</span>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function CookiesArticlePage() {
  return (
    <main className={`${montserrat.className} bg-[#0B0E26] text-[#EEF0FA]`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Hero */}
      <section className="bg-[#12153A] border-b border-[#262C66] pt-32">
        <div className="max-w-4xl mx-auto px-6 pb-16 flex flex-col gap-6">
          <p className="m-0 text-sm font-bold tracking-[0.12em] uppercase text-[#9BA2D6]">
            <Link href="/terms-of-visibility" className="text-[#9BA2D6] hover:text-[#FFC61A]">
              Terms of Visibility
            </Link>{' '}
            · Article · December 4, 2026
          </p>
          <h1 className={`${heading} m-0 text-[length:clamp(30px,7vw,60px)] leading-[1.04] break-words`}>
            Who benefits when you <span className="text-[#FFC61A]">click accept?</span>
          </h1>
          <p className="m-0 text-[21px] leading-relaxed text-[#C5CAEC] max-w-2xl">{ARTICLE.subtitle}</p>
          <p className="m-0 text-[15px] text-[#9BA2D6]">By Lenise Kenney · Signal &amp; Structure AI</p>
        </div>
      </section>

      {/* Article */}
      <article className="max-w-[720px] mx-auto px-6 pt-14 pb-10 flex flex-col gap-6">
        {ARTICLE.intro.map((p, i) => (
          <p key={i} className={paragraph}>
            {p}
          </p>
        ))}

        {ARTICLE.sections.map((s) => (
          <section key={s.number} className="flex flex-col gap-6 pt-8" aria-labelledby={`section-${s.number}`}>
            <h2
              id={`section-${s.number}`}
              className={`${montserrat.className} m-0 flex items-baseline gap-4 text-[28px] leading-tight font-extrabold text-[#EEF0FA]`}
            >
              <span className="text-[#FFC61A] font-black text-[32px]" aria-hidden="true">
                {s.number}
              </span>
              <span>{s.title}</span>
            </h2>
            {s.blocks.map((b, i) => renderBlock(b, i))}
          </section>
        ))}

        <div className="mt-10 border-l-[5px] border-[#FFC61A] pl-6 py-2">
          <p className="m-0 text-[24px] leading-snug font-bold text-[#EEF0FA]">{ARTICLE.closing}</p>
        </div>
      </article>

      {/* Sources */}
      <section className="max-w-[720px] mx-auto px-6 pb-16" aria-labelledby="sources">
        <h2 id="sources" className={`${montserrat.className} m-0 mb-4 text-lg font-bold text-[#EEF0FA]`}>
          Sources
        </h2>
        <ul className="m-0 pl-5 flex flex-col gap-2 text-[15px] leading-relaxed text-[#9BA2D6]">
          {ARTICLE.sources.map((s) => (
            <li key={s.text}>
              {s.url ? (
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-[#C5CAEC] underline decoration-[#4A5190] underline-offset-4 hover:text-[#FFC61A]">
                  {s.text}
                </a>
              ) : (
                s.text
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Back to the section */}
      <section className="bg-[#12153A] border-t border-[#262C66]">
        <div className="max-w-6xl mx-auto px-6 py-14 flex flex-wrap gap-6 items-center justify-between">
          <div className="flex-[999_1_480px] min-w-0">
            <p className="m-0 mb-2 text-2xl font-bold">More fine print, read in plain words</p>
            <p className="m-0 text-base text-[#C5CAEC]">Platform terms, what changed, and the papers.</p>
          </div>
          <Link
            href="/terms-of-visibility"
            className="bg-[#FFC61A] text-[#0B0E26] font-bold px-6 py-3.5 rounded-lg hover:bg-[#FFE066] transition-colors"
          >
            Back to Terms of Visibility
          </Link>
        </div>
      </section>

      <div className="border-t border-[#262C66]">
        <div className="max-w-6xl mx-auto px-6 py-7 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-[#9BA2D6]">
          <span>Terms of Visibility is made by Signal &amp; Structure AI.</span>
          <span>
            Found an error?{' '}
            <Link href="/contact" className="text-[#FFC61A] hover:text-[#FFE066]">
              Send a correction
            </Link>
          </span>
        </div>
      </div>
    </main>
  );
}
