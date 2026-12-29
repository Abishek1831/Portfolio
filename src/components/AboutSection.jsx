import { PORTFOLIO } from '../data/portfolio';

export default function AboutSection() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <span className="section-kicker">01 — Mission Brief</span>
            <h2 className="section-title">
              Engineering with <span className="serif-italic">clarity,</span> shipped with intent.
            </h2>
          </div>
        </div>

        <div className="about-grid">
          <div className="bento-card reveal">
            <p className="about-lead">
              I’m a 3rd-year Computer Science &amp; Engineering undergraduate at Rajalakshmi Engineering College who
              bridges clean backend logic with interfaces real customers actually trust.
            </p>
            <p className="about-body">
              What excites me isn’t hype — it’s software that earns its keep. Whether I’m architecting explainable
              decision engines like <strong>FraudLens</strong>, engineering zero double-claim APIs with{' '}
              <strong>SQLite WAL</strong>, or pitching <strong>200+ local businesses</strong> and shipping five
              production websites end-to-end, I care about systems that are deterministic, resilient, and
              human-friendly.
            </p>
            <div className="chip-row" style={{ marginTop: 26 }}>
              <span className="chip">Class of 2028</span>
              <span className="chip">Greater Chennai Area</span>
              <span className="chip">Acentra 2026 Finalist</span>
              <span className="chip">2 Internships Completed</span>
            </div>
          </div>

          <div className="principles">
            {PORTFOLIO.principles.map((p) => (
              <div key={p.num} className="principle reveal">
                <span className="principle-num">{p.num}</span>
                <h4>{p.title}</h4>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
