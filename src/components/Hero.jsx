import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Clock, FileText } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import HeroSpotlightCard from './HeroSpotlightCard';

function AnimatedCounter({ value, suffix }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }
    const start = performance.now();
    const duration = 1100;
    let raf;
    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return (
    <>
      {display}
      {suffix}
    </>
  );
}

export default function Hero({ onCopy, onCopyResume }) {
  const { profile, metrics, marquee } = PORTFOLIO;
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    function updateClock() {
      try {
        setIstTime(
          new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
          }).format(new Date())
        );
      } catch {
        setIstTime('IST');
      }
    }
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-top-pills reveal in">
          <div className="hero-eyebrow">
            <span className="pulse-dot" />
            <span>{profile.status}</span>
          </div>
          {istTime && (
            <div className="hero-eyebrow clock-pill">
              <Clock size={13} />
              <span>Chennai · {istTime} IST</span>
            </div>
          )}
        </div>

        <div className="hero-grid">
          <div>
            <h1 className="hero-title reveal in">
              Software built
              <br />
              to <span className="serif-italic">explain,</span> scale
              <br />
              &amp; <span className="serif-italic">convert.</span>
            </h1>

            <p className="hero-lead reveal in">
              I’m <strong>{profile.name}</strong> — a <span className="nowrap">3rd&#8209;year</span> Computer Science &amp; Engineering undergraduate at{' '}
              {profile.college} (Class of {profile.gradYear}). I craft explainable AI systems,{' '}
              <span className="nowrap">resilient</span> backend systems, and live{' '}
              <span className="nowrap">e&#8209;commerce</span> experiences built for real customers.
            </p>

            <div className="hero-cta reveal in">
              <a href="#flagships" className="btn btn-primary magnetic">
                Explore My Work
                <ArrowRight size={17} />
              </a>
              <a href="#playground" className="btn btn-ghost">
                Try Live Lab
              </a>
              <button className="btn btn-ghost btn-sm" onClick={onCopyResume}>
                <FileText size={14} /> Copy Summary
              </button>
              <button className="btn btn-ghost btn-sm" onClick={() => onCopy(profile.emailPersonal)}>
                Copy Email
              </button>
            </div>

            <div className="hero-socials reveal in">
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <ArrowUpRight size={14} /> GitHub / Abishek1831
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <ArrowUpRight size={14} /> LinkedIn
              </a>
              <a href={profile.fraudlensLive} target="_blank" rel="noopener noreferrer">
                <ArrowUpRight size={14} /> FraudLens Live Demo
              </a>
            </div>
          </div>

          <HeroSpotlightCard />
        </div>

        <div className="metrics-grid">
          {metrics.map((m) => (
            <div key={m.label} className="metric-card reveal">
              <div className="metric-value">
                <AnimatedCounter value={m.value} suffix={m.suffix} />
              </div>
              <div className="metric-label">{m.label}</div>
              <div className="metric-sub">{m.sub}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="marquee-wrap" aria-hidden="true">
        <div className="marquee-track">
          {[...marquee, ...marquee].map((item, i) => (
            <span key={i} className="marquee-item">
              {item} <span className="marquee-sep" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
