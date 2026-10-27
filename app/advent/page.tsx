import AdventCalendar from '@/components/advent/AdventCalendar';
import Lighthouse from '@/components/advent/Lighthouse';
import NewsletterForm from '@/components/NewsletterForm';
import { withSocial } from '@/lib/seo';

export const metadata = withSocial({
  title: '12 Days of Signal | Signal & Structure AI',
  description: 'A free lighthouse advent calendar, December 1 to 12. Open a door each day for a two-minute tip that helps AI understand your business, delivered to your inbox.',
  alternates: { canonical: '/advent' },
});

export default function AdventPage() {
  return (
    <main className="bg-stone min-h-screen">
      <section className="max-w-4xl mx-auto px-4 pt-16 pb-10 text-center">
        <div className="flex justify-center mb-5">
          <div className="rounded-full bg-navy w-36 h-36 flex items-end justify-center overflow-hidden shadow-card">
            <Lighthouse />
          </div>
        </div>
        <p className="font-body text-sm font-semibold uppercase tracking-[0.18em] text-copper">December 1 to 12, 2026</p>
        <h1 className="font-display text-navy text-4xl md:text-6xl mt-3 leading-tight">12 Days of Signal</h1>
        <p className="font-body text-navy/80 text-lg md:text-xl max-w-2xl mx-auto mt-5 leading-relaxed">
          A little light for your business every day. Each morning a new door opens with one two-minute tip that helps AI understand what you do, so the right people can find you.
        </p>
        <div className="mt-8 [&_input]:min-w-0 [&_input]:w-full">
          <NewsletterForm source="advent-2026" buttonText="Save my spot" />
          <p className="font-body text-sm text-warmgray mt-3">Free. One short email a day for 12 days. Day 12 has a gift.</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 pb-20">
        <AdventCalendar />
        <p className="font-body text-center text-warmgray text-sm mt-5">Doors open each day starting December 1. Tap one to peek.</p>
      </section>
    </main>
  );
}
