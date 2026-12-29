import { useEffect, useRef, useState } from 'react';

const BOOT_LOGS = [
  { at: 0, text: 'INIT // NEURAL INTERFACE v2.6' },
  { at: 22, text: 'SYNC // CORE MODULES ........... OK' },
  { at: 46, text: 'LOAD // 13 PROJECT NODES ....... OK' },
  { at: 68, text: 'AUTH // IDENTITY: ABISHEK D ... OK' },
  { at: 88, text: 'STAT // ALL SYSTEMS ONLINE' }
];

// Generate 60 radial compass ticks around center (160, 160)
const TICKS = Array.from({ length: 60 }, (_, i) => {
  const angle = (i * 6 * Math.PI) / 180;
  const isMajor = i % 5 === 0;
  const r1 = isMajor ? 128 : 134;
  const r2 = 142;
  return {
    i,
    isMajor,
    x1: 160 + Math.cos(angle) * r1,
    y1: 160 + Math.sin(angle) * r1,
    x2: 160 + Math.cos(angle) * r2,
    y2: 160 + Math.sin(angle) * r2
  };
});

// 10 Arc-Reactor coil segments
const COILS = Array.from({ length: 10 }, (_, i) => i * 36);

export default function IntroLoader({ onDone }) {
  const [percent, setPercent] = useState(0);
  const [exiting, setExiting] = useState(false);
  const exitingRef = useRef(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onDone();
      return;
    }

    const totalMs = 3000;
    const start = performance.now();
    let raf;
    let exitTimer;

    function tick(now) {
      const p = Math.min(1, (now - start) / totalMs);
      const eased = 1 - Math.pow(1 - p, 2);
      setPercent(Math.round(eased * 100));

      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else if (!exitingRef.current) {
        exitingRef.current = true;
        setExiting(true);
        exitTimer = setTimeout(onDone, 680);
      }
    }

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(exitTimer);
    };
  }, [onDone]);

  function handleSkip() {
    if (exitingRef.current) return;
    exitingRef.current = true;
    setExiting(true);
    setTimeout(onDone, 480);
  }

  const progR = 104;
  const progC = 2 * Math.PI * progR;
  const progOffset = progC * (1 - percent / 100);
  const visibleLogs = BOOT_LOGS.filter((l) => percent >= l.at);
  const statusText = percent < 35 ? 'INITIALIZING' : percent < 82 ? 'CALIBRATING' : 'ONLINE';

  return (
    <div
      className={`jarvis-loader ${exiting ? 'is-exiting' : ''}`}
      role="status"
      aria-label="J.A.R.V.I.S. style portfolio boot screen"
      onClick={handleSkip}
    >
      {/* Subtle Holographic Grid + Moving Scanline */}
      <div className="jarvis-grid" aria-hidden="true" />
      <div className="jarvis-scanline" aria-hidden="true" />
      <div className="jarvis-vignette" aria-hidden="true" />
      <div className="jarvis-flash" aria-hidden="true" />

      {/* 4 Viewport Corner Brackets */}
      <span className="jv-bracket tl" aria-hidden="true" />
      <span className="jv-bracket tr" aria-hidden="true" />
      <span className="jv-bracket bl" aria-hidden="true" />
      <span className="jv-bracket br" aria-hidden="true" />

      {/* Top HUD Telemetry */}
      <div className="jv-top-bar" aria-hidden="true">
        <div className="jv-chip">
          <span className="jv-dot" />
          <span>HUD.OS // SYS.BOOT v2.6</span>
        </div>
        <div className="jv-chip jv-right">
          <span>13.08°N · 80.27°E</span>
          <span className="jv-sep">|</span>
          <span>{statusText}</span>
        </div>
      </div>

      {/* Central Precision Arc-Reactor / J.A.R.V.I.S. Dial */}
      <div className="jv-center-stack" aria-hidden="true">
        <div className="jv-reactor">
          <div className="jv-core-aura" />

          <svg className="jv-svg" viewBox="0 0 320 320">
            {/* Outer compass tick ring */}
            <g className="jv-spin-slow">
              {TICKS.map((t) => (
                <line
                  key={t.i}
                  x1={t.x1}
                  y1={t.y1}
                  x2={t.x2}
                  y2={t.y2}
                  className={t.isMajor ? 'jv-tick-major' : 'jv-tick'}
                />
              ))}
            </g>

            {/* Segmented outer data arcs */}
            <g className="jv-spin-rev">
              <circle cx="160" cy="160" r="118" className="jv-arc-outer" />
              <circle cx="160" cy="160" r="150" className="jv-arc-hair" />
            </g>

            {/* Live power progress ring */}
            <circle cx="160" cy="160" r={progR} className="jv-prog-track" />
            <circle
              cx="160"
              cy="160"
              r={progR}
              className="jv-prog-fill"
              strokeDasharray={progC}
              strokeDashoffset={progOffset}
              transform="rotate(-90 160 160)"
            />

            {/* Arc-Reactor Turbine Coils */}
            <g className="jv-spin-med">
              {COILS.map((deg) => (
                <rect
                  key={deg}
                  x="155"
                  y="73"
                  width="10"
                  height="16"
                  rx="2"
                  className="jv-coil"
                  transform={`rotate(${deg} 160 160)`}
                />
              ))}
            </g>

            {/* Inner precision crosshair ring */}
            <g className="jv-spin-fast">
              <circle cx="160" cy="160" r="64" className="jv-inner-dash" />
              <line x1="160" y1="84" x2="160" y2="96" className="jv-cross" />
              <line x1="160" y1="224" x2="160" y2="236" className="jv-cross" />
              <line x1="84" y1="160" x2="96" y2="160" className="jv-cross" />
              <line x1="224" y1="160" x2="236" y2="160" className="jv-cross" />
            </g>
          </svg>

          {/* Center Glowing Identity Core */}
          <div className="jv-core">
            <span className="jv-core-letter">A</span>
          </div>
        </div>

        {/* Identity Nameplate */}
        <div className={`jv-identity ${percent >= 18 ? 'show' : ''}`}>
          <strong>ABISHEK D</strong>
          <span>SOFTWARE DEVELOPER · CHENNAI</span>
        </div>
      </div>

      {/* Bottom HUD Boot Logs + Power Readout */}
      <div className="jv-bottom-bar" aria-hidden="true">
        <div className="jv-logs">
          {visibleLogs.map((l) => (
            <div key={l.text} className="jv-log-line">
              <span>&gt;</span> {l.text}
            </div>
          ))}
        </div>

        <div className="jv-power">
          <div className="jv-pwr-row">
            <span>SYS PWR</span>
            <strong>{String(percent).padStart(3, '0')}%</strong>
          </div>
          <div className="jv-pwr-bar">
            <div className="jv-pwr-fill" style={{ width: `${percent}%` }} />
          </div>
          <span className="jv-skip">CLICK ANYWHERE TO SKIP</span>
        </div>
      </div>
    </div>
  );
}
