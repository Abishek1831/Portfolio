import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';

const STARS = [
  [8, 12, 1.8, 0.2], [18, 62, 1.3, 1.4], [32, 10, 1.6, 0.8], [48, 6, 1.2, 2.2],
  [66, 12, 1.9, 1.1], [80, 20, 1.5, 2.6], [92, 38, 1.7, 0.4], [88, 68, 1.2, 1.9],
  [76, 82, 1.6, 0.7], [60, 88, 1.3, 2.8], [26, 84, 1.8, 1.3], [12, 74, 1.2, 0.5],
  [6, 46, 1.5, 2.1], [16, 32, 1.1, 1.6], [30, 24, 1.0, 2.9], [62, 26, 1.2, 0.3],
  [82, 54, 1.5, 1.7], [44, 76, 1.1, 2.4], [20, 48, 0.9, 0.9], [90, 14, 1.3, 1.2],
  [42, 18, 1.0, 1.8], [56, 68, 1.1, 0.6], [70, 62, 1.3, 2.5], [14, 86, 1.0, 1.0],
  [94, 62, 1.4, 2.0], [34, 72, 1.1, 0.1], [62, 9, 0.9, 2.7], [76, 34, 1.1, 1.5],
  [4, 24, 1.2, 0.9], [95, 26, 1.0, 1.7], [22, 18, 0.9, 2.3], [52, 82, 1.2, 0.4]
];

// Radius % from center of the square arena + angular speed (deg/sec)
const RING_CONFIG = {
  inner: { radiusPct: 22, speed: 12 },   // clockwise
  mid: { radiusPct: 34.5, speed: -8.5 }, // counter-clockwise
  outer: { radiusPct: 46.5, speed: 6 }   // clockwise
};

const GALAXY_PLANETS = [
  // Inner Core Languages (4)
  {
    id: 'java',
    label: 'Java',
    ring: 'inner',
    angle: 0,
    planetColor: '#ff9a76',
    kind: 'Core Language',
    meta: 'OOP · DSA',
    title: 'Java & Object-Oriented Design',
    detail: 'Primary CS foundation strengthened during my Uniq Technologies internship (Dec 2025 – Jan 2026).',
    chips: ['Java', 'OOP', 'DSA', 'Backend']
  },
  {
    id: 'python',
    label: 'Python',
    ring: 'inner',
    angle: 90,
    planetColor: '#f6d365',
    kind: 'Core Language',
    meta: 'APIs · ML',
    title: 'Python & FastAPI Ecosystem',
    detail: 'Drives rule engines, SAR imagery pipelines, LLM verification & concurrency APIs.',
    chips: ['Python', 'FastAPI', 'pytest', 'Ollama']
  },
  {
    id: 'ts',
    label: 'TypeScript',
    ring: 'inner',
    angle: 180,
    planetColor: '#61dafb',
    kind: 'Core Language',
    meta: 'Web · Full-Stack',
    title: 'TypeScript, React & Next.js',
    detail: 'Type-safe frontend engineering for FraudLens, Civic Balance & this portfolio.',
    chips: ['TypeScript', 'React', 'Next.js', 'Tailwind']
  },
  {
    id: 'sql',
    label: 'SQL',
    ring: 'inner',
    angle: 270,
    planetColor: '#a78bfa',
    kind: 'Data Layer',
    meta: 'Relational · GIS',
    title: 'SQL, PostgreSQL & PostGIS',
    detail: 'Schema design, PL/SQL, SQLite WAL atomic claims, MySQL, MongoDB & Oracle SQL.',
    chips: ['PostgreSQL', 'PostGIS', 'SQLite WAL', 'MySQL']
  },

  // Mid Stack Belt (4)
  {
    id: 'firebase',
    label: 'Firebase',
    ring: 'mid',
    angle: 30,
    planetColor: '#fbbf24',
    kind: 'Cloud Platform',
    meta: 'Production',
    title: 'Firebase Suite (Auth · Firestore · RTDB)',
    detail: 'Backbone of 4+ live freelance stores plus REC Live Bus Tracking real-time GPS.',
    chips: ['Firestore', 'RTDB', 'Auth', 'FCM']
  },
  {
    id: 'aws',
    label: 'AWS',
    ring: 'mid',
    angle: 120,
    planetColor: '#fb923c',
    kind: 'Cloud & Serverless',
    meta: 'Serverless',
    title: 'AWS Chalice & Serverless',
    detail: 'Serverless Python APIs built with AWS Chalice, Netlify Functions & cloud fundamentals.',
    chips: ['AWS Chalice', 'Netlify Fn', 'REST APIs']
  },
  {
    id: 'security',
    label: 'Security',
    ring: 'mid',
    angle: 210,
    planetColor: '#34d399',
    kind: 'Cisco Track',
    meta: 'Dec 2026',
    title: 'Cybersecurity Credentials (×3)',
    detail: 'Cisco Networking Academy: Endpoint Security, Cyber Threat Mgmt & Intro to Cybersecurity.',
    chips: ['Endpoint Sec', 'Threat Mgmt', 'Credly']
  },
  {
    id: 'git',
    label: 'GitHub',
    ring: 'mid',
    angle: 300,
    planetColor: '#38bdf8',
    kind: 'Version Control',
    meta: '33+ Repos',
    title: 'Git, GitHub & Full-Stack Tooling',
    detail: 'Branching, team collaboration & live deployment workflows across 33+ repositories.',
    chips: ['Git', 'GitHub', 'Razorpay', 'Cloudinary']
  },

  // Outer Flagship Universe (5)
  {
    id: 'fraudlens',
    label: 'FraudLens',
    ring: 'outer',
    angle: 18,
    planetColor: 'var(--accent)',
    kind: 'Featured · 2026',
    meta: 'Team Lead',
    title: 'FraudLens — Decision Engine',
    detail: 'Explainable, modular rule-based fraud detection platform with Rule Studio & analyst workflow.',
    chips: ['React', 'FastAPI', 'Rule Engine'],
    href: PORTFOLIO.profile.fraudlensLive,
    highlight: true
  },
  {
    id: 'carebridge',
    label: 'CareBridge',
    ring: 'outer',
    angle: 90,
    planetColor: '#7b93ff',
    kind: 'AI × Health',
    meta: 'EN · TA · HI',
    title: 'CareBridge — Discharge Coordinator',
    detail: 'Evidence-gated post-discharge plans verified against source text with clinician escalation.',
    chips: ['Python', 'LLMs', 'Rules'],
    href: 'https://care-bridge-tawny.vercel.app/'
  },
  {
    id: 'civic',
    label: 'Civic Balance',
    ring: 'outer',
    angle: 162,
    planetColor: '#5eead4',
    kind: 'CivicTech',
    meta: 'OR-Tools',
    title: 'Civic Balance · WARDWISE',
    detail: 'Ward planning studio with deterministic simulation, OR-Tools optimizer & quadratic voting.',
    chips: ['Next.js', 'FastAPI', 'PostGIS'],
    href: 'https://civic-balance-two.vercel.app/'
  },
  {
    id: 'offline-doc',
    label: 'Offline AI',
    ring: 'outer',
    angle: 234,
    planetColor: '#a78bfa',
    kind: 'Local LLM',
    meta: '100% Offline',
    title: 'Offline Document Analyser',
    detail: 'Private local-LLM document Q&A powered by Ollama — zero cloud API calls, zero data leaves device.',
    chips: ['Python', 'Ollama', 'Privacy'],
    href: 'https://offline-analyzer.vercel.app/'
  },
  {
    id: 'clients',
    label: '5+ Live Sites',
    ring: 'outer',
    angle: 306,
    planetColor: '#f472b6',
    kind: 'Freelance',
    meta: '200+ Pitched',
    title: 'Freelance Production Studio',
    detail: 'End-to-end e-commerce & business sites shipped for 5+ real brands across Tamil Nadu.',
    chips: ['srilabel.com', 'giftyzen', 'ajsmiles'],
    href: '#projects',
    highlight: true
  }
];

export default function HeroSpotlightCard() {
  const [activeIndex, setActiveIndex] = useState(
    GALAXY_PLANETS.findIndex((p) => p.id === 'fraudlens')
  );
  const [paused, setPaused] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const pausedRef = useRef(false);
  const visibleRef = useRef(true);
  const shellRef = useRef(null);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  // Pause galaxy rAF whenever scrolled offscreen for silky 60fps scrolling!
  useEffect(() => {
    const el = shellRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Single JS animation clock driving exact (x, y) coordinates:
  // Pills are NEVER rotated, so they stay 100% upright & immune to HMR desync!
  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let raf;
    let last = performance.now();
    function tick(now) {
      const dt = (now - last) / 1000;
      last = now;
      if (!pausedRef.current && visibleRef.current) {
        setElapsed((prev) => prev + Math.min(dt, 0.05));
      }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const active = GALAXY_PLANETS[activeIndex];
  const stepPrev = () => setActiveIndex((i) => (i - 1 + GALAXY_PLANETS.length) % GALAXY_PLANETS.length);
  const stepNext = () => setActiveIndex((i) => (i + 1) % GALAXY_PLANETS.length);

  return (
    <aside
      ref={shellRef}
      className={`galaxy-shell reveal in ${paused ? 'paused' : ''}`}
      aria-label="Interactive galaxy showcase centered on A"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Dedicated Unobstructed Galaxy Arena */}
      <div className="galaxy-arena">
        <div className="galaxy-nebula" aria-hidden="true" />
        <div className="galaxy-nebula-2" aria-hidden="true" />
        <div className="galaxy-swirl" aria-hidden="true" />
        <div className="shooting-star" aria-hidden="true" />

        <div className="galaxy-stars" aria-hidden="true">
          {STARS.map(([x, y, size, delay], i) => (
            <span
              key={i}
              className="star-dot"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                width: `${size * 2}px`,
                height: `${size * 2}px`,
                animationDelay: `${delay}s`
              }}
            />
          ))}
        </div>

        {/* Static crisp orbital guide circles */}
        <div className="orbit-track-circle track-outer" aria-hidden="true" />
        <div className="orbit-track-circle track-mid" aria-hidden="true" />
        <div className="orbit-track-circle track-inner" aria-hidden="true" />

        {/* Center Luminous Star — "A" */}
        <div className="galaxy-core-wrap" aria-hidden="true">
          <div className="core-accretion" />
          <div className="galaxy-core">
            <span className="galaxy-core-letter">A</span>
          </div>
        </div>

        {/* All 13 Planets Positioned via Exact (x, y) — Always 100% Upright! */}
        {GALAXY_PLANETS.map((n, idx) => {
          const cfg = RING_CONFIG[n.ring];
          const deg = n.angle + elapsed * cfg.speed;
          const rad = (deg * Math.PI) / 180;
          const left = 50 + Math.cos(rad) * cfg.radiusPct;
          const top = 50 + Math.sin(rad) * cfg.radiusPct;
          const isActive = active.id === n.id;

          return (
            <button
              key={n.id}
              type="button"
              className={`galaxy-planet-btn ${n.ring !== 'outer' ? 'compact-pill' : ''} ${n.highlight ? 'is-featured' : ''} ${isActive ? 'active' : ''}`}
              style={{ left: `${left}%`, top: `${top}%` }}
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
            >
              <i
                className={`planet-orb ${n.ring !== 'outer' ? 'small-orb' : ''}`}
                style={{ '--pc': n.planetColor }}
                aria-hidden="true"
              />
              {n.label}
            </button>
          );
        })}
      </div>

      {/* Row 3: Readout Dock Sitting Cleanly BELOW the Entire Galaxy */}
      <div className="galaxy-readout-dock">
        <div className="readout-head">
          <div className="readout-badge-row">
            <span className="readout-planet" style={{ '--pc': active.planetColor }} aria-hidden="true" />
            <span className="readout-kind">{active.kind}</span>
            <span className="readout-sep">·</span>
            <span className="readout-meta">{active.meta}</span>
          </div>
          <div className="readout-nav">
            <button type="button" onClick={stepPrev} aria-label="Previous planet">
              <ChevronLeft size={14} />
            </button>
            <button type="button" onClick={stepNext} aria-label="Next planet">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        <div className="readout-main">
          <div className="readout-copy">
            <strong>{active.title}</strong>
            <span>{active.detail}</span>
            <div className="readout-chips">
              {active.chips.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
          </div>
          {active.href && (
            <a
              href={active.href}
              target={active.href.startsWith('#') ? undefined : '_blank'}
              rel={active.href.startsWith('#') ? undefined : 'noopener noreferrer'}
              className="readout-link"
              aria-label={`Open ${active.title}`}
            >
              <ArrowUpRight size={15} />
            </a>
          )}
        </div>
      </div>
    </aside>
  );
}
