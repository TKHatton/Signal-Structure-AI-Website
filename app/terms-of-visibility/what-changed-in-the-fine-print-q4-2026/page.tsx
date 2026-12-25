import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isPublished } from '@/lib/blog-posts';
import { Montserrat } from 'next/font/google';
import { withSocial } from '@/lib/seo';
import { ARTICLE, type Block } from './content';
import { CHART_SVG } from './charts';

// Terms of Visibility quarterly report, October to December 2026. Same look as /terms-of-visibility:
// night blues plus streetlight gold, Montserrat. Charts are inline SVG so they draw in the page font.

const montserrat = Montserrat({
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  display: 'swap',
});

const SLUG = 'what-changed-in-the-fine-print-q4-2026';
const PATH = `/terms-of-visibility/${SLUG}`;
const PAGE_URL = `https://signalstructure.ai${PATH}`;
const PUBLISHED = '2026-12-27';
const DESCRIPTION =
  'The Terms of Visibility report for October to December 2026, by Lenise Kenney: what changed in Google Cloud, Google Workspace, OpenAI, and Anthropic terms and policies, who carries the responsibility when an AI agent acts, and the dates to know in 2027. With charts and sources.';

export const metadata = withSocial({
  title: `${ARTICLE.title} | Terms of Visibility`,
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
  about: ['platform terms of service', 'AI agents', 'Google Cloud', 'Google Workspace', 'OpenAI', 'Anthropic', 'indemnity'],
  inLanguage: 'en-US',
  isAccessibleForFree: true,
  datePublished: PUBLISHED,
  dateModified: PUBLISHED,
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

function Chart({ n }: { n: number }) {
  const meta = ARTICLE.charts[String(n)];
  return (
    <figure className="m-0 my-4 flex flex-col gap-3">
      <div
        className={`${montserrat.className} rounded-[18px] overflow-hidden border border-[#262C66]`}
        dangerouslySetInnerHTML={{ __html: CHART_SVG[String(n)] }}
      />
      <figcaption className="text-[15px] leading-relaxed text-[#C5CAEC]">
        <span className="font-bold text-[#EEF0FA]">{/[.?!]$/.test(meta.caption) ? meta.caption : `${meta.caption}.`}</span> Picture description: {meta.description}
      </figcaption>
    </figure>
  );
}

function renderBlock(block: Block, key: number) {
  if (block.type === 'chart') return <Chart key={key} n={block.n} />;
  if (block.type === 'list') {
    return (
      <ul key={key} className="m-0 pl-0 list-none flex flex-col gap-4">
        {block.items.map((it, i) => (
          <li key={i} className="border-l-[3px] border-[#FFC61A] pl-5 text-[19px] leading-[1.7] text-[#DDE1F5]">
            {it.lead && <span className="font-bold text-[#FFC61A]">{it.lead} </span>}
            {it.text}
          </li>
        ))}
      </ul>
    );
  }
  return (
    <p key={key} className={paragraph}>
      {block.lead && <span className="font-bold text-[#EEF0FA]">{block.lead} </span>}
      {block.text}
    </p>
  );
}

export default function Q4ReportPage() {
  // Hidden until its date; the Sunday rebuild (.github/workflows/sunday-publish.yml) shows it.
  if (!isPublished({ date: PUBLISHED })) notFound();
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
            · Quarterly report · December 27, 2026
          </p>
          <h1 className={`${heading} m-0 text-[length:clamp(30px,7vw,60px)] leading-[1.04] break-words`}>
            What changed in the fine print: <span className="text-[#FFC61A]">October to December 2026</span>
          </h1>
          <p className="m-0 text-[21px] leading-relaxed text-[#C5CAEC] max-w-2xl">{ARTICLE.subtitle}</p>
          <p className="m-0 text-[15px] text-[#9BA2D6]">By Lenise Kenney</p>
        </div>
      </section>

      {/* Article */}
      <article className="max-w-[760px] mx-auto px-6 pt-14 pb-10 flex flex-col gap-6">
        {ARTICLE.intro.map((b, i) => renderBlock(b, i))}

        {ARTICLE.sections.map((s, si) => (
          <section key={si} className="flex flex-col gap-6 pt-8" aria-labelledby={`section-${si}`}>
            <h2
              id={`section-${si}`}
              className={`${montserrat.className} m-0 flex items-baseline gap-4 text-[28px] leading-tight font-extrabold text-[#EEF0FA]`}
            >
              {s.number && (
                <span className="text-[#FFC61A] font-black text-[32px]" aria-hidden="true">
                  {s.number}
                </span>
              )}
              <span>{s.title}</span>
            </h2>
            {s.blocks.map((b, i) => renderBlock(b, i))}
          </section>
        ))}
      </article>

      {/* Sources */}
      <section className="max-w-[760px] mx-auto px-6 pb-16" aria-labelledby="sources">
        <h2 id="sources" className={`${montserrat.className} m-0 mb-4 text-lg font-bold text-[#EEF0FA]`}>
          Sources
        </h2>
        <ul className="m-0 pl-5 flex flex-col gap-2 text-[15px] leading-relaxed text-[#9BA2D6]">
          {ARTICLE.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-[#C5CAEC] underline decoration-[#4A5190] underline-offset-4 hover:text-[#FFC61A]">
                {s.text}
              </a>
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
