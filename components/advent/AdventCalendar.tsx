'use client';

import { useEffect, useState } from 'react';
import { ADVENT_DAYS, AdventDay, isDoorOpen } from '@/lib/advent';
import Lighthouse from './Lighthouse';

// Numbers are scattered, like a real advent calendar.
const ORDER = [7, 2, 11, 5, 9, 1, 12, 4, 8, 3, 10, 6];
// Small size and tilt changes so the doors feel hand-placed.
const LOOK: Record<number, { span: number; tilt: number; color: string }> = {
  1: { span: 2, tilt: -2, color: '#C4423C' },
  2: { span: 1, tilt: 1.5, color: '#2D6A4F' },
  3: { span: 1, tilt: -1, color: '#C17A3A' },
  4: { span: 1, tilt: 2, color: '#243660' },
  5: { span: 1, tilt: -1.5, color: '#C4423C' },
  6: { span: 1, tilt: 1, color: '#2D6A4F' },
  7: { span: 2, tilt: -0.5, color: '#C17A3A' },
  8: { span: 1, tilt: 1.5, color: '#C4423C' },
  9: { span: 2, tilt: -2, color: '#243660' },
  10: { span: 1, tilt: 1, color: '#2D6A4F' },
  11: { span: 2, tilt: -1, color: '#C4423C' },
  12: { span: 2, tilt: 0.5, color: '#C17A3A' },
};

export default function AdventCalendar() {
  const [now, setNow] = useState<Date | null>(null);
  const [preview, setPreview] = useState(false);
  const [opened, setOpened] = useState<number[]>([]);
  const [shaking, setShaking] = useState<number | null>(null);
  const [active, setActive] = useState<AdventDay | null>(null);

  useEffect(() => {
    setNow(new Date());
    setPreview(new URLSearchParams(window.location.search).get('preview') === '1');
  }, []);

  const tap = (d: AdventDay) => {
    if (!now) return;
    if (!isDoorOpen(d.day, now, preview)) {
      setShaking(d.day);
      setTimeout(() => setShaking(null), 900);
      return;
    }
    setOpened((o) => (o.includes(d.day) ? o : [...o, d.day]));
    setTimeout(() => setActive(d), 1500);
  };

  return (
    <div className="scene">
      <div className="snow" aria-hidden="true">
        {Array.from({ length: 40 }).map((_, i) => (
          <span key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i * 0.7) % 9}s`, animationDuration: `${7 + (i % 6)}s`, width: 3 + (i % 4), height: 3 + (i % 4) }} />
        ))}
      </div>

      <div className="grid">
        {ORDER.map((n) => {
          const d = ADVENT_DAYS[n - 1];
          const look = LOOK[n];
          const isOpen = opened.includes(n);
          const locked = now ? !isDoorOpen(n, now, preview) : true;
          return (
            <button
              key={n}
              type="button"
              onClick={() => tap(d)}
              className={`cell ${look.span === 2 ? 'wide' : ''} ${shaking === n ? 'shake' : ''}`}
              style={{ transform: `rotate(${look.tilt}deg)` }}
              aria-label={locked ? `Day ${n}, opens December ${n}` : `Open day ${n}: ${d.title}`}
            >
              <div className="inside">
                {isOpen && <Lighthouse small />}
              </div>
              <div className={`door ${isOpen ? 'open' : ''}`} style={{ background: look.color }}>
                <span className="num">{n}</span>
                <span className="knob" />
                <span className="ribbon" />
              </div>
              {shaking === n && <span className="bubble">Opens Dec {n}</span>}
            </button>
          );
        })}
      </div>

      {active && (
        <div className="overlay" role="dialog" aria-modal="true" aria-label={`Day ${active.day}`} onClick={() => setActive(null)}>
          <div className="card" onClick={(e) => e.stopPropagation()}>
            <div className="cardTop">
              <Lighthouse />
              <div>
                <div className="dayTag">Day {active.day} of 12</div>
                <h3>{active.title}</h3>
              </div>
            </div>
            {active.videoUrl && (
              <div className="video">
                <iframe src={active.videoUrl} title={active.title} allowFullScreen />
              </div>
            )}
            <p>{active.tip}</p>
            <a className="go" href={active.link.href}>{active.link.label} →</a>
            <button className="close" type="button" onClick={() => setActive(null)}>Close</button>
          </div>
        </div>
      )}

      <style jsx>{`
        .scene { position: relative; overflow: hidden; border-radius: 28px; padding: 36px 24px 40px;
          background: radial-gradient(ellipse at 50% 0%, #2a3d68 0%, #1B2B4B 45%, #131F37 100%); }
        .snow span { position: absolute; top: -10px; border-radius: 50%; background: #fff; opacity: .7;
          animation-name: fall; animation-timing-function: linear; animation-iteration-count: infinite; }
        @keyframes fall { to { transform: translateY(820px) translateX(30px); } }
        .grid { position: relative; display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; grid-auto-flow: dense; max-width: 760px; margin: 0 auto; }
        .cell { position: relative; aspect-ratio: 1 / 1; border: 0; padding: 0; background: transparent; cursor: pointer; perspective: 800px; }
        .cell.wide { grid-column: span 2; aspect-ratio: 2.15 / 1; }
        .inside { position: absolute; inset: 0; border-radius: 14px; background: #0f1830; box-shadow: inset 0 0 24px rgba(0,0,0,.6);
          display: flex; align-items: flex-end; justify-content: center; overflow: hidden; }
        .door { position: absolute; inset: 0; border-radius: 14px; transform-origin: left center; transition: transform 1.1s cubic-bezier(.3,.7,.3,1);
          box-shadow: 0 6px 16px rgba(0,0,0,.35), inset 0 0 0 3px rgba(255,255,255,.12); display: flex; align-items: center; justify-content: center; }
        .door.open { transform: rotateY(-105deg); }
        .num { font-family: 'DM Serif Display', serif; color: #F5F0EB; font-size: clamp(30px, 6vw, 54px); text-shadow: 0 2px 0 rgba(0,0,0,.2); }
        .knob { position: absolute; right: 12px; top: 50%; width: 8px; height: 8px; border-radius: 50%; background: #E9C46A; }
        .ribbon { position: absolute; top: 0; bottom: 0; left: 50%; width: 6px; margin-left: -3px; background: rgba(233,196,106,.55); }
        .cell:hover .door:not(.open) { transform: rotateY(-12deg); }
        .shake { animation: shake .6s; }
        @keyframes shake { 0%,100% { translate: 0 } 20% { translate: -6px 0 } 40% { translate: 6px 0 } 60% { translate: -4px 0 } 80% { translate: 4px 0 } }
        .bubble { position: absolute; left: 50%; top: -14px; transform: translateX(-50%); background: #F5F0EB; color: #1B2B4B;
          font: 600 13px 'DM Sans', sans-serif; padding: 6px 10px; border-radius: 999px; white-space: nowrap; z-index: 3; box-shadow: 0 4px 10px rgba(0,0,0,.25); }
        .overlay { position: fixed; inset: 0; background: rgba(10,16,32,.7); display: flex; align-items: center; justify-content: center; padding: 16px; z-index: 50;
          animation: fade .3s; }
        @keyframes fade { from { opacity: 0 } }
        .card { position: relative; background: #F5F0EB; color: #1B2B4B; border-radius: 22px; max-width: 520px; width: 100%; padding: 28px; animation: pop .45s cubic-bezier(.2,1.4,.4,1); }
        @keyframes pop { from { transform: scale(.7); opacity: 0 } }
        .cardTop { display: flex; gap: 16px; align-items: center; margin-bottom: 12px; }
        .dayTag { font: 600 12px 'DM Sans', sans-serif; letter-spacing: .14em; text-transform: uppercase; color: #C17A3A; }
        h3 { font-family: 'DM Serif Display', serif; font-size: 28px; line-height: 1.15; }
        p { font: 17px/1.6 'DM Sans', sans-serif; margin: 8px 0 20px; }
        .video { position: relative; padding-top: 56.25%; margin: 8px 0 12px; border-radius: 12px; overflow: hidden; }
        .video iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
        .go { display: inline-block; background: #C17A3A; color: #fff; font: 600 16px 'DM Sans', sans-serif; padding: 12px 20px; border-radius: 10px; text-decoration: none; }
        .go:hover { background: #A66830; }
        .close { position: absolute; top: 14px; right: 16px; background: none; border: 0; font: 14px 'DM Sans', sans-serif; color: #6B7280; cursor: pointer; }
        @media (max-width: 640px) {
          .scene { padding: 24px 12px 28px; border-radius: 20px; }
          .grid { grid-template-columns: repeat(3, 1fr); gap: 12px; }
          .cell.wide { grid-column: span 1; aspect-ratio: 1 / 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .snow { display: none; }
          .door { transition: none; }
        }
      `}</style>
    </div>
  );
}
