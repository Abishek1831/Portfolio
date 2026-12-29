import { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Search, X } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import ProjectVisual from './ProjectVisual';

const FILTERS = [
  { id: 'all', label: 'All (13)' },
  { id: 'hackathons', label: 'AI & Products (5)' },
  { id: 'freelance', label: 'Freelance Live (5)' },
  { id: 'systems', label: 'Full-Stack & Systems (3)' }
];

function handleTilt(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty('--rx', `${(0.5 - y) * 5.5}deg`);
  el.style.setProperty('--ry', `${(x - 0.5) * 6.5}deg`);
  el.style.setProperty('--cx', `${x * 100}%`);
  el.style.setProperty('--cy', `${y * 100}%`);
}

function resetTilt(e) {
  const el = e.currentTarget;
  el.style.setProperty('--rx', '0deg');
  el.style.setProperty('--ry', '0deg');
}

export default function ProjectsSection({ onSelectProject, skillFilter, onClearSkillFilter }) {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const projects = useMemo(() => {
    let list = filter === 'all' ? PORTFOLIO.projects : PORTFOLIO.projects.filter((p) => p.category === filter);
    if (skillFilter) {
      const sk = skillFilter.toLowerCase();
      list = list.filter((p) => p.stack.some((s) => s.toLowerCase().includes(sk) || sk.includes(s.toLowerCase())));
    }
    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q) ||
          p.stack.some((s) => s.toLowerCase().includes(q))
      );
    }
    return list;
  }, [filter, search, skillFilter]);

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <span className="section-kicker">04 — Project Constellation</span>
            <h2 className="section-title">
              Built, tested &amp; <span className="serif-italic">in production.</span>
            </h2>
          </div>
          <p className="section-desc">
            Filter by category, search any technology, or click a card to dive into the full case study.
          </p>
        </div>

        <div className="projects-toolbar reveal">
          <div className="filter-bar" role="tablist" aria-label="Filter projects">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                className={`filter-btn ${filter === f.id ? 'active' : ''}`}
                onClick={() => setFilter(f.id)}
                role="tab"
                aria-selected={filter === f.id}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="search-box">
            <Search size={14} />
            <input
              type="text"
              placeholder="Search stack or project…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search projects"
            />
            {search && (
              <button type="button" onClick={() => setSearch('')} aria-label="Clear search">
                <X size={13} />
              </button>
            )}
          </div>
        </div>

        {skillFilter && (
          <div className="active-skill-banner">
            <span>
              Filtered by skill: <strong>{skillFilter}</strong> ({projects.length} matching)
            </span>
            <button type="button" onClick={onClearSkillFilter}>
              <X size={13} /> Clear
            </button>
          </div>
        )}

        {projects.length ? (
          <div className="projects-grid">
            {projects.map((p) => (
              <article
                key={p.id}
                className="project-card tilt-card reveal in"
                onClick={() => onSelectProject(p)}
                onPointerMove={handleTilt}
                onPointerLeave={resetTilt}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(p);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Open details for ${p.title}`}
              >
                <ProjectVisual visual={p.visual} index={p.index} badge={p.badge} rows={p.rows} />

                <div className="project-body">
                  <div className="project-title-row">
                    <div>
                      <h3 className="project-title">{p.title}</h3>
                      <div className="project-subtitle">{p.subtitle}</div>
                    </div>
                    <span className="project-arrow" aria-hidden="true">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>

                  <p className="project-summary">{p.summary}</p>

                  <div className="chip-row">
                    {p.stack.slice(0, 5).map((s) => (
                      <span key={s} className="chip">
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="project-footer">
                    <span className="mono muted-xs">{p.year}</span>
                    <div className="project-links" onClick={(e) => e.stopPropagation()}>
                      {p.github && (
                        <a href={p.github} target="_blank" rel="noopener noreferrer">
                          <Github size={14} /> Code
                        </a>
                      )}
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noopener noreferrer">
                          <ExternalLink size={14} /> Live
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>No projects match your current filter.</p>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                setFilter('all');
                setSearch('');
                onClearSkillFilter();
              }}
            >
              Reset all filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
