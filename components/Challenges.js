'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { challengeChapters } from '@/lib/challenges';

// Each sketch has a "bad" layer (turbulence) and a "good" layer (clear skies).
// The card cross-fades between them when it resolves.
const sketches = {
  vendor: [
    <>
      <rect className="fa" x="38" y="20" width="44" height="32" rx="4" />
      <path d="M46 32h28M46 41h18" />
      <g className="j">
        <rect className="fa" x="52" y="8" width="16" height="13" rx="2" />
        <path d="M55 8V6a5 5 0 0 1 10 0v2" />
      </g>
    </>,
    <>
      <rect className="fa" x="22" y="20" width="44" height="32" rx="4" />
      <path d="M30 32h28M30 41h18" />
      <path className="flow" d="M70 36h30M94 29l7 7-7 7" />
    </>,
  ],
  supplier: [
    <>
      <rect className="j" x="30" y="10" width="60" height="44" rx="5" strokeDasharray="4 3" />
      <circle className="fa" cx="60" cy="32" r="7" />
      <path d="M44 10v44M76 10v44" />
    </>,
    <>
      <circle className="fa" cx="60" cy="32" r="7" />
      <path className="flow" d="M60 32 20 12M60 32l40-20M60 32 20 52M60 32l40 20" />
      <circle className="fa" cx="20" cy="12" r="4" />
      <circle className="fa" cx="100" cy="12" r="4" />
      <circle className="fa" cx="20" cy="52" r="4" />
      <circle className="fa" cx="100" cy="52" r="4" />
    </>,
  ],
  fragmented: [
    <>
      <rect className="fa j" x="8" y="8" width="26" height="18" rx="3" />
      <rect className="fa j" x="86" y="12" width="26" height="18" rx="3" />
      <rect className="fa j" x="44" y="40" width="26" height="18" rx="3" />
      <path d="M34 16h12M74 22l10-4M56 40v-8" strokeDasharray="2 4" />
    </>,
    <>
      <circle className="fa" cx="60" cy="32" r="8" />
      <rect className="fa" x="8" y="8" width="26" height="18" rx="3" />
      <rect className="fa" x="86" y="8" width="26" height="18" rx="3" />
      <rect className="fa" x="47" y="46" width="26" height="14" rx="3" />
      <path className="flow" d="M34 17 53 28M86 17 67 28M60 40v6" />
    </>,
  ],
  slow: [
    <>
      <path d="M10 14h80M10 32h80" />
      <path d="M10 50h30" />
      <circle className="spin" cx="62" cy="50" r="6" strokeDasharray="6 6" />
      <circle className="blink f" cx="106" cy="50" r="3" />
    </>,
    <>
      <path d="M10 14h80M10 32h80" />
      <path d="M10 50h30" strokeDasharray="2 4" />
      <path d="M96 14l5 5 9-10M96 32l5 5 9-10" />
      <path className="flow" d="M44 50h50M88 44l7 6-7 6" />
    </>,
  ],
  pricing: [
    <>
      <path d="M20 50a40 40 0 0 1 80 0" />
      <line className="swing" x1="60" y1="50" x2="60" y2="18" style={{ transformOrigin: '60px 50px' }} />
      <circle className="f" cx="60" cy="50" r="3" />
    </>,
    <>
      <path d="M20 50a40 40 0 0 1 80 0" />
      <path d="M26 36l4 3M60 14v6M94 36l-4 3" />
      <line x1="60" y1="50" x2="80" y2="24" />
      <circle className="f" cx="60" cy="50" r="3" />
      <path d="M36 58h12M54 58h12M72 58h12" />
    </>,
  ],
  postbooking: [
    <>
      <rect className="fa j" x="10" y="14" width="30" height="16" rx="3" style={{ transform: 'rotate(-12deg)' }} />
      <rect className="fa j" x="46" y="36" width="30" height="16" rx="3" style={{ transform: 'rotate(8deg)' }} />
      <rect className="fa j" x="80" y="10" width="30" height="16" rx="3" style={{ transform: 'rotate(14deg)' }} />
      <text className="f blink" x="52" y="24" fontSize="14">?</text>
    </>,
    <>
      <path d="M14 14h60M14 32h60M14 50h60" />
      <path d="M86 14l5 5 9-10M86 32l5 5 9-10M86 50l5 5 9-10" />
    </>,
  ],
  blind: [
    <>
      <path d="M12 14h60M12 32h60M12 50h60" strokeDasharray="3 3" />
      <text className="f blink" x="84" y="20" fontSize="14">?</text>
      <text className="f blink" x="94" y="38" fontSize="14" style={{ animationDelay: '0.3s' }}>?</text>
      <text className="f blink" x="84" y="56" fontSize="14" style={{ animationDelay: '0.6s' }}>?</text>
    </>,
    <>
      <circle className="fa" cx="16" cy="32" r="8" />
      <path d="M30 14h50M30 32h50M30 50h50" />
      <path d="M90 14l5 5 9-10M90 32l5 5 9-10M90 50l5 5 9-10" />
    </>,
  ],
  costs: [
    <>
      <rect className="fa rise" x="14" y="44" width="16" height="12" style={{ '--d': '0s' }} />
      <rect className="fa rise" x="38" y="34" width="16" height="22" style={{ '--d': '0.15s' }} />
      <rect className="fa rise" x="62" y="22" width="16" height="34" style={{ '--d': '0.3s' }} />
      <rect className="fa rise" x="86" y="8" width="16" height="48" style={{ '--d': '0.45s' }} />
    </>,
    <>
      <rect className="fa" x="14" y="34" width="16" height="22" />
      <rect className="fa" x="38" y="34" width="16" height="22" />
      <rect className="fa" x="62" y="34" width="16" height="22" />
      <rect className="fa" x="86" y="34" width="16" height="22" />
      <path className="flow" d="M8 24h104" />
    </>,
  ],
  brand: [
    <>
      <rect className="fa" x="30" y="10" width="60" height="44" rx="5" />
      <path d="M40 24h40M40 34h40M40 44h24" />
      <circle className="fa" cx="60" cy="17" r="3" />
    </>,
    <>
      <rect className="fa" x="30" y="10" width="60" height="44" rx="5" />
      <circle className="pulse" cx="48" cy="26" r="7" />
      <path d="M62 22h18M62 30h14M40 44h40" />
      <circle className="f" cx="100" cy="18" r="4" />
      <circle className="f" cx="100" cy="32" r="4" />
      <circle className="f" cx="100" cy="46" r="4" />
    </>,
  ],
  rigid: [
    <>
      <rect className="fa j" x="14" y="16" width="36" height="32" rx="3" />
      <path d="M70 12v16M70 36v16M98 12v16M98 36v16M70 12h28M70 52h28" strokeDasharray="3 3" />
    </>,
    <>
      <rect className="fa slide" x="14" y="12" width="24" height="18" rx="3" style={{ '--d': '0s' }} />
      <rect className="fa slide" x="44" y="12" width="24" height="18" rx="3" style={{ '--d': '0.3s' }} />
      <rect className="fa slide" x="74" y="12" width="24" height="18" rx="3" style={{ '--d': '0.6s' }} />
      <rect className="fa slide" x="29" y="36" width="24" height="18" rx="3" style={{ '--d': '0.9s' }} />
      <rect className="fa slide" x="59" y="36" width="24" height="18" rx="3" style={{ '--d': '1.2s' }} />
    </>,
  ],
  devs: [
    <>
      <circle className="spin" cx="60" cy="32" r="16" strokeWidth="6" strokeDasharray="5 4" style={{ animationDuration: '1.1s' }} />
      <circle cx="60" cy="32" r="8" />
      <text className="f blink" x="86" y="20" fontSize="16">!</text>
    </>,
    <>
      <rect className="fa" x="30" y="8" width="60" height="20" rx="3" />
      <rect className="fa" x="30" y="36" width="60" height="20" rx="3" />
      <circle className="f blink" cx="42" cy="18" r="2.5" />
      <circle className="f blink" cx="42" cy="46" r="2.5" style={{ animationDelay: '0.5s' }} />
      <path d="M96 30l5 5 9-10" />
    </>,
  ],
  control: [
    <>
      <path d="M12 14h50M12 32h50M12 50h50" />
      <text className="f blink" x="74" y="20" fontSize="12">??</text>
      <text className="f blink" x="74" y="38" fontSize="12" style={{ animationDelay: '0.3s' }}>??</text>
      <text className="f blink" x="74" y="56" fontSize="12" style={{ animationDelay: '0.6s' }}>??</text>
    </>,
    <>
      <path className="fa" d="M36 8l18 6v14c0 12-8 20-18 24-10-4-18-12-18-24V14Z" />
      <path d="M27 28l6 6 11-13" />
      <path d="M70 18h36M70 32h36M70 46h36" />
    </>,
  ],
  expand: [
    <>
      <rect className="fa" x="40" y="22" width="40" height="22" rx="3" />
      <rect className="j" x="8" y="22" width="22" height="22" rx="3" strokeDasharray="3 3" />
      <rect className="j" x="90" y="22" width="22" height="22" rx="3" strokeDasharray="3 3" />
      <path d="M19 28v10M14 33h10M101 28v10M96 33h10" />
    </>,
    <>
      <rect className="fa rise" x="10" y="38" width="22" height="18" style={{ '--d': '0s' }} />
      <rect className="fa rise" x="38" y="28" width="22" height="28" style={{ '--d': '0.2s' }} />
      <rect className="fa rise" x="66" y="18" width="22" height="38" style={{ '--d': '0.4s' }} />
      <rect className="fa rise" x="94" y="8" width="18" height="48" style={{ '--d': '0.6s' }} />
    </>,
  ],
  reporting: [
    <>
      <rect className="j" x="10" y="10" width="18" height="12" />
      <rect className="j" x="44" y="30" width="18" height="12" />
      <rect className="j" x="82" y="14" width="18" height="12" />
      <rect className="j" x="24" y="44" width="18" height="12" />
      <rect className="j" x="70" y="46" width="18" height="12" />
    </>,
    <>
      <rect className="fa rise" x="16" y="38" width="16" height="18" style={{ '--d': '0s' }} />
      <rect className="fa rise" x="40" y="28" width="16" height="28" style={{ '--d': '0.15s' }} />
      <rect className="fa rise" x="64" y="20" width="16" height="36" style={{ '--d': '0.3s' }} />
      <rect className="fa rise" x="88" y="10" width="16" height="46" style={{ '--d': '0.45s' }} />
      <path d="M10 34 40 24l24-8 40-8" />
    </>,
  ],
};

function Sketch({ id }) {
  const [bad, good] = sketches[id];
  return (
    <div className="ch-sketch sk" aria-hidden="true">
      <svg viewBox="0 0 120 64" focusable="false">
        <g className="sk-b">{bad}</g>
        <g className="sk-g">{good}</g>
      </svg>
    </div>
  );
}

const total = challengeChapters.reduce((n, c) => n + c.items.length, 0);

export default function Challenges() {
  const trackRef = useRef(null);
  const [done, setDone] = useState(() => new Set());

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const cards = Array.from(track.querySelectorAll('[data-ch]'));
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const rect = track.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * 0.5 - rect.top) / rect.height));
      track.style.setProperty('--p', p.toFixed(4));

      // A card resolves once it has climbed into the middle of the screen.
      // Cards scrolled past are resolved too, so fast scrolling skips nothing.
      const ready = [];
      cards.forEach((el) => {
        if (el.getBoundingClientRect().top < vh * 0.6) ready.push(el.dataset.ch);
      });
      setDone((prev) => {
        if (ready.every((id) => prev.has(id))) return prev;
        const next = new Set(prev);
        ready.forEach((id) => next.add(id));
        return next;
      });
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const resolve = (id) =>
    setDone((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });

  const count = done.size;
  const all = count === total;
  let n = 0;

  return (
    <section className="section challenges" id="challenges" aria-labelledby="ch-title">
      <div className="wrap">
        <header className="section-head section-head-center">
          <p className="eyebrow" data-reveal>
            Problem / solution highlights
          </p>
          <h2 id="ch-title" className="section-title" data-reveal style={{ '--i': 1 }}>
            <span>Fourteen things that quietly hold</span>
            <em>a travel business back.</em>
          </h2>
          <p className="lede" data-reveal style={{ '--i': 2 }}>
            Scroll to clear the turbulence. Each challenge resolves into the SkyTravex approach.
          </p>
        </header>

        <div className="ch-track" ref={trackRef}>
          <div className="ch-hud" role="status" aria-live="polite">
            <svg viewBox="0 0 36 36" aria-hidden="true">
              <circle className="ch-hud-bg" cx="18" cy="18" r="15" />
              <circle className="ch-hud-fg" cx="18" cy="18" r="15" pathLength="1" style={{ strokeDashoffset: 1 - count / total }} />
            </svg>
            <span>
              <strong>{count}</strong> of {total} resolved
            </span>
          </div>

          <div className="ch-rail" aria-hidden="true">
            <span className="ch-rail-fill" />
            <svg className="ch-plane" viewBox="-10 -12 20 24">
              <path d="M0 11 -6.500-8 0-4 6.500-8Z" fill="#00d8f0" />
            </svg>
          </div>

          {challengeChapters.map((chapter) => (
            <div className="ch-chapter" key={chapter.label}>
              <div className="ch-chapter-head" data-reveal>
                <p className="ch-chapter-label">{chapter.label} / 02</p>
                <h3>
                  <span>{chapter.line}</span> <em>{chapter.accent}</em>
                </h3>
                <p>{chapter.text}</p>
              </div>

              <ul className="ch-list">
                {chapter.items.map((item) => {
                  n += 1;
                  const ok = done.has(item.id);
                  return (
                    <li
                      key={item.id}
                      data-ch={item.id}
                      className={`ch-card${ok ? ' is-ok' : ''}`}
                      onClick={() => resolve(item.id)}
                    >
                      <span className="ch-node" aria-hidden="true" />
                      <div className="ch-q">
                        <span className="ch-num">{String(n).padStart(2, '0')}</span>
                        <h4>{item.title}</h4>
                        <p>{item.q}</p>
                      </div>
                      <Sketch id={item.id} />
                      <div className="ch-a">
                        <span className="ch-a-label">The SkyTravex approach</span>
                        <p>{item.a}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className={`ch-cta${all ? ' is-all' : ''}`}>
          <p>{all ? 'All fourteen cleared. Clear skies ahead.' : 'Keep scrolling to clear the rest.'}</p>
          <div className="ch-cta-actions">
            <Link href="/product" className="btn btn-primary chase">
              Discover the SkyTravex Advantage
            </Link>
            <Link href="/demo" className="btn">
              Request a Technology Demo
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
