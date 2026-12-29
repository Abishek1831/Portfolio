import { useState } from 'react';
import { FileText, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'flagships', label: 'Flagships' },
  { id: 'playground', label: 'Lab' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Stack' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' }
];

export default function Navbar({
  scrolled,
  activeSection,
  theme,
  accent,
  onToggleTheme,
  onSetAccent,
  onOpenCmd,
  onCopyResume
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href="#top" className="brand" aria-label="Abishek D home">
            <span className="brand-mark">AD</span>
            <span>
              Abishek D<span className="accent-dot">.</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <div className="accent-picker" role="group" aria-label="Accent color theme">
              {PORTFOLIO.accents.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  className={`swatch ${accent === a.id ? 'active' : ''}`}
                  style={{ '--sw': a.color }}
                  onClick={() => onSetAccent(a.id)}
                  title={`${a.label} accent`}
                  aria-label={`Use ${a.label} accent`}
                />
              ))}
            </div>

            <button className="icon-btn hide-md" onClick={onCopyResume} title="Copy recruiter-ready resume summary">
              <FileText size={14} />
              <span>Summary</span>
            </button>

            <button className="icon-btn" onClick={onOpenCmd} aria-label="Open command palette">
              <Search size={15} />
              <span className="cmd-btn-label">Search</span>
              <span className="kbd-hint">Ctrl K</span>
            </button>

            <button
              className="icon-btn square-btn"
              onClick={onToggleTheme}
              aria-label="Toggle color theme"
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            <button
              className="icon-btn menu-toggle"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-nav open">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <button
            type="button"
            className="btn btn-primary btn-sm"
            style={{ marginTop: 6 }}
            onClick={() => {
              onCopyResume();
              setMenuOpen(false);
            }}
          >
            <FileText size={14} /> Copy Recruiter Summary
          </button>
        </div>
      )}
    </>
  );
}
