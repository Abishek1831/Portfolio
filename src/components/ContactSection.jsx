import { useState } from 'react';
import { FileText, Send } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';

export default function ContactSection({ onCopy, onCopyResume, onToast }) {
  const { profile } = PORTFOLIO;
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      onToast('Please fill in your name, email, and message.');
      return;
    }
    const subj = form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`;
    const body = `Hi Abishek,\n\n${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`;
    window.location.href = `mailto:${profile.emailPersonal}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
    onToast('Opening your email client…');
    setForm({ name: '', email: '', subject: '', message: '' });
  }

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="contact-panel reveal">
          <div>
            <span className="section-kicker">07 — Contact</span>
            <h2 className="contact-title">
              Let’s craft something <span className="serif-italic">unforgettable.</span>
            </h2>
            <p className="about-body" style={{ marginTop: 18, maxWidth: 440 }}>
              Whether you’re hiring for a software engineering or full-stack internship, need a sharp freelance web
              build, or want to collaborate on a project — my inbox is wide open.
            </p>

            <div className="contact-list">
              <div className="contact-row">
                <a href={`mailto:${profile.emailPersonal}`} className="contact-email-link">
                  {profile.emailPersonal}
                </a>
                <button type="button" onClick={() => onCopy(profile.emailPersonal)}>
                  Copy
                </button>
              </div>
              <div className="contact-row">
                <span>github.com/Abishek1831</span>
                <a className="contact-pill-link" href={profile.github} target="_blank" rel="noopener noreferrer">
                  Visit
                </a>
              </div>
              <div className="contact-row">
                <span>linkedin.com/in/abishek-d-18a9b4331</span>
                <a className="contact-pill-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  Visit
                </a>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-ghost btn-sm"
              style={{ marginTop: 18 }}
              onClick={onCopyResume}
            >
              <FileText size={14} /> Copy Full Recruiter Summary
            </button>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="cfName">Your Name</label>
              <input
                id="cfName"
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="cfEmail">Your Email</label>
              <input
                id="cfEmail"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="cfSubject">Subject</label>
              <input
                id="cfSubject"
                type="text"
                placeholder="How can I help?"
                value={form.subject}
                onChange={(e) => setForm((s) => ({ ...s, subject: e.target.value }))}
              />
            </div>
            <div className="field">
              <label htmlFor="cfMessage">Message</label>
              <textarea
                id="cfMessage"
                placeholder="Write your message here…"
                value={form.message}
                onChange={(e) => setForm((s) => ({ ...s, message: e.target.value }))}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Send Message
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
