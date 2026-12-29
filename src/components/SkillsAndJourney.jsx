import { ArrowUpRight, Code2, Cpu, Database, Layers, Shield } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';

const ICON_MAP = {
  code: Code2,
  layers: Layers,
  cpu: Cpu,
  database: Database,
  shield: Shield
};

function countMatches(skill) {
  const sk = skill.toLowerCase();
  return PORTFOLIO.projects.filter((p) =>
    p.stack.some((s) => s.toLowerCase().includes(sk) || sk.includes(s.toLowerCase()))
  ).length;
}

export default function SkillsAndJourney({ onPickSkill }) {
  return (
    <>
      <section className="section" id="skills">
        <div className="container">
          <div className="section-header reveal">
            <div>
              <span className="section-kicker">05 — Tech Galaxy</span>
              <h2 className="section-title">
                Tools I reach for <span className="serif-italic">every day.</span>
              </h2>
            </div>
            <p className="section-desc">
              Click any technology with a project badge to jump straight to the builds using it.
            </p>
          </div>

          <div className="skills-grid">
            {PORTFOLIO.skills.map((group) => {
              const Icon = ICON_MAP[group.icon] || Code2;
              return (
                <div key={group.group} className="skill-card reveal">
                  <h3>
                    <span className="skill-icon">
                      <Icon size={16} />
                    </span>
                    {group.group}
                  </h3>
                  <div className="skill-tags">
                    {group.items.map((item) => {
                      const matches = countMatches(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          className={`skill-tag ${matches > 0 ? 'clickable' : ''}`}
                          onClick={() => matches > 0 && onPickSkill(item)}
                          title={matches > 0 ? `Show ${matches} project(s) built with ${item}` : item}
                        >
                          <span>{item}</span>
                          {matches > 0 && <em className="skill-count">{matches}</em>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" id="journey">
        <div className="container">
          <div className="section-header reveal">
            <div>
              <span className="section-kicker">06 — Orbit &amp; Credentials</span>
              <h2 className="section-title">
                Experience that <span className="serif-italic">compounds.</span>
              </h2>
            </div>
          </div>

          <div className="journey-grid">
            <div>
              <h3 className="sub-heading">Experience</h3>
              <div className="timeline">
                {PORTFOLIO.experience.map((e) => (
                  <div key={e.role} className="timeline-item reveal">
                    <div className="timeline-meta">
                      <span className="timeline-period">{e.period}</span>
                      <span className="timeline-type">{e.type}</span>
                    </div>
                    <h3>{e.role}</h3>
                    <div className="timeline-org">{e.org}</div>
                    <p className="timeline-desc">{e.description}</p>
                    <div className="chip-row">
                      {e.tags.map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="sub-heading">Education</h3>
              <div className="timeline">
                {PORTFOLIO.education.map((ed) => (
                  <div key={ed.degree} className="timeline-item reveal">
                    <div className="timeline-meta">
                      <span className="timeline-period">{ed.period}</span>
                      <span className="timeline-type">Education</span>
                    </div>
                    <h3>{ed.degree}</h3>
                    <div className="timeline-org">{ed.school}</div>
                    <p className="timeline-desc" style={{ marginBottom: 0 }}>
                      {ed.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <h3 className="sub-heading reveal" style={{ marginTop: 48 }}>
            Live Freelance Client Deployments (5+)
          </h3>
          <div className="clients-strip reveal">
            {PORTFOLIO.liveClients.map((c) => (
              <a
                key={c.url}
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="client-link-card"
              >
                <div>
                  <strong>{c.name}</strong>
                  <span>{c.stack}</span>
                </div>
                <ArrowUpRight size={15} />
              </a>
            ))}
          </div>

          <h3 className="sub-heading reveal" style={{ marginTop: 48 }}>
            Honors &amp; Certifications ({PORTFOLIO.achievements.length})
          </h3>
          <div className="creds-grid">
            {PORTFOLIO.achievements.map((a) => (
              <div key={a.title} className="cred-card reveal">
                <span className="cred-tag">{a.tag}</span>
                <h4>{a.title}</h4>
                <div className="cred-issuer">{a.issuer}</div>
                <p>{a.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
