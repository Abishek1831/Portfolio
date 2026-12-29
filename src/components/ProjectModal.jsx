import { ExternalLink, Github, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="overlay open" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          <X size={18} />
        </button>
        <span className="modal-badge">{project.badge}</span>
        <h3>{project.title}</h3>
        <p className="project-subtitle" style={{ fontSize: '0.9rem', marginTop: 6 }}>
          {project.subtitle}
        </p>
        <div className="modal-meta">
          <span>Role: {project.role}</span>
          <span>Year: {project.year}</span>
        </div>
        <p style={{ color: 'var(--text)', fontSize: '1rem', lineHeight: 1.7 }}>{project.summary}</p>
        <ul className="modal-list">
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <div className="chip-row">
          {project.stack.map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
        </div>
        <div className="modal-actions">
          {project.live && (
            <a className="btn btn-primary btn-sm" href={project.live} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={15} /> Open Live Site
            </a>
          )}
          {project.github && (
            <a className="btn btn-ghost btn-sm" href={project.github} target="_blank" rel="noopener noreferrer">
              <Github size={15} /> View Source on GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
