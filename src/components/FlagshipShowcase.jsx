import { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink, Github } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';

export default function FlagshipShowcase({ onSelectProject }) {
  const [idx, setIdx] = useState(0);
  const flagships = PORTFOLIO.flagships;
  const active = flagships[idx];
  const project = PORTFOLIO.projects.find((p) => p.id === active.id);

  const prev = () => setIdx((i) => (i - 1 + flagships.length) % flagships.length);
  const next = () => setIdx((i) => (i + 1) % flagships.length);

  return (
    <section className="section section-compact" id="flagships">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <span className="section-kicker">02 — Flagship Systems</span>
            <h2 className="section-title">
              Systems under the <span className="serif-italic">spotlight.</span>
            </h2>
          </div>
          <div className="carousel-controls">
            <button className="icon-btn square-btn" onClick={prev} aria-label="Previous flagship">
              <ChevronLeft size={16} />
            </button>
            <span className="mono muted-xs">
              0{idx + 1} / 0{flagships.length}
            </span>
            <button className="icon-btn square-btn" onClick={next} aria-label="Next flagship">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div className="flagship-tabs reveal">
          {flagships.map((f, i) => {
            const p = PORTFOLIO.projects.find((item) => item.id === f.id);
            return (
              <button
                key={f.id}
                className={`flagship-tab ${i === idx ? 'active' : ''}`}
                onClick={() => setIdx(i)}
              >
                <span className="mono">0{i + 1}</span>
                <span>{p?.title}</span>
              </button>
            );
          })}
        </div>

        {project && (
          <div key={active.id} className="flagship-stage reveal in">
            <div className="flagship-info">
              <span className="flagship-kicker">{active.kicker}</span>
              <h3>{project.title}</h3>
              <p className="flagship-tagline">{active.tagline}</p>

              <div className="flagship-stats">
                {[active.statA, active.statB, active.statC].map((st) => (
                  <div key={st.label} className="flagship-stat">
                    <span className="mono">{st.label}</span>
                    <strong>{st.value}</strong>
                  </div>
                ))}
              </div>

              <div className="hero-cta" style={{ marginTop: 26 }}>
                <button className="btn btn-primary btn-sm" onClick={() => onSelectProject(project)}>
                  Read Case Study <ArrowRight size={15} />
                </button>
                {project.live && (
                  <a className="btn btn-ghost btn-sm" href={project.live} target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={14} /> Live Demo
                  </a>
                )}
                <a className="btn btn-ghost btn-sm" href={project.github} target="_blank" rel="noopener noreferrer">
                  <Github size={14} /> Source
                </a>
              </div>
            </div>

            <div className="flagship-flow" aria-label={`${project.title} architecture flow`}>
              <div className="flow-header">
                <span className="mono muted-xs">PIPELINE ARCHITECTURE</span>
                <span className="flow-live">● DETERMINISTIC</span>
              </div>
              <div className="flow-nodes">
                {active.flow.map((node, i) => (
                  <div key={node.title} className="flow-step">
                    <div className="flow-node">
                      <span className="flow-num">0{i + 1}</span>
                      <strong>{node.title}</strong>
                      <span>{node.sub}</span>
                    </div>
                    {i < active.flow.length - 1 && (
                      <div className="flow-connector" aria-hidden="true">
                        <span className="flow-pulse" style={{ animationDelay: `${i * 0.45}s` }} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
