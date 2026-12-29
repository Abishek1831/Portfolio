import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PORTFOLIO } from './data/portfolio';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import FlagshipShowcase from './components/FlagshipShowcase';
import PlaygroundSection from './components/PlaygroundSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsAndJourney from './components/SkillsAndJourney';
import ContactSection from './components/ContactSection';
import SectionRail from './components/SectionRail';
import ProjectModal from './components/ProjectModal';
import CommandPalette from './components/CommandPalette';
import IntroLoader from './components/IntroLoader';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('ad-theme-v2') || 'dark');
  const [accent, setAccent] = useState(() => {
    const saved = localStorage.getItem('ad-accent-v2');
    return ['mint', 'cobalt', 'amber', 'rose'].includes(saved) ? saved : 'mint';
  });
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('top');
  const [skillFilter, setSkillFilter] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [toast, setToast] = useState('');
  const toastTimer = useRef(null);
  const spotlightRef = useRef(null);

  const handleIntroDone = useCallback(() => {
    setShowIntro(false);
  }, []);

  const showToast = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2800);
  }, []);

  const handleCopy = useCallback(
    async (value, label) => {
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        // toast still confirms value
      }
      showToast(label || `Copied ${value}`);
    },
    [showToast]
  );

  const handleCopyResume = useCallback(() => {
    handleCopy(PORTFOLIO.resumeSummary, 'Recruiter summary copied to clipboard!');
  }, [handleCopy]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      localStorage.setItem('ad-theme-v2', next);
      return next;
    });
  }, []);

  const handleSetAccent = useCallback(
    (next) => {
      setAccent(next);
      localStorage.setItem('ad-accent-v2', next);
      const meta = PORTFOLIO.accents.find((a) => a.id === next);
      if (meta) showToast(`Accent theme: ${meta.label}`);
    },
    [showToast]
  );

  const handlePickSkill = useCallback(
    (skill) => {
      setSkillFilter(skill);
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      showToast(`Filtered projects by ${skill}`);
    },
    [showToast]
  );

  useEffect(() => {
    if (theme === 'light') document.documentElement.setAttribute('data-theme', 'light');
    else document.documentElement.removeAttribute('data-theme');
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accent);
  }, [accent]);

  useEffect(() => {
    document.body.style.overflow = selectedProject || cmdOpen || showIntro ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject, cmdOpen, showIntro]);

  useEffect(() => {
    function onKey(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSelectedProject(null);
        setCmdOpen((o) => !o);
      } else if (e.key === 'Escape') {
        setSelectedProject(null);
        setCmdOpen(false);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const ids = ['about', 'flagships', 'playground', 'projects', 'skills', 'journey', 'contact'];
    let scrollTicking = false;
    function updateScroll() {
      const top = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docH > 0 ? Math.min(100, (top / docH) * 100) : 0);
      setScrolled(top > 20);
      let current = 'top';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && top >= el.offsetTop - 180) current = id;
      }
      setActiveSection(current);
      scrollTicking = false;
    }

    function onScroll() {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateScroll);
      }
    }

    let moveRaf = null;
    function onMove(e) {
      if (moveRaf) return;
      const { clientX, clientY } = e;
      moveRaf = requestAnimationFrame(() => {
        if (spotlightRef.current) {
          spotlightRef.current.style.transform = `translate3d(${clientX - 270}px, ${clientY - 270}px, 0)`;
        }
        moveRaf = null;
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    updateScroll();

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
      if (moveRaf) cancelAnimationFrame(moveRaf);
      io.disconnect();
    };
  }, []);

  const commands = useMemo(
    () => [
      { label: 'Go to Top', hint: 'Nav', action: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
      { label: 'Go to About', hint: 'Section', action: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Go to Flagships', hint: 'Section', action: () => document.getElementById('flagships')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Go to Live Engineering Lab', hint: 'Interactive', action: () => document.getElementById('playground')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Go to Projects Archive', hint: 'Section', action: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Go to Skills Matrix', hint: 'Section', action: () => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Go to Journey & Certs', hint: 'Section', action: () => document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Go to Contact', hint: 'Section', action: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Copy Recruiter Resume Summary', hint: 'Copy', action: handleCopyResume },
      { label: `Copy Email (${PORTFOLIO.profile.emailPersonal})`, hint: 'Copy', action: () => handleCopy(PORTFOLIO.profile.emailPersonal) },
      { label: 'Toggle Dark / Light Theme', hint: 'Theme', action: toggleTheme },
      ...PORTFOLIO.accents.map((a) => ({
        label: `Accent: ${a.label}`,
        hint: 'Color',
        action: () => handleSetAccent(a.id)
      })),
      { label: 'Open GitHub Profile', hint: 'External', action: () => window.open(PORTFOLIO.profile.github, '_blank') },
      { label: 'Open LinkedIn Profile', hint: 'External', action: () => window.open(PORTFOLIO.profile.linkedin, '_blank') },
      ...PORTFOLIO.projects.map((p) => ({
        label: `Project: ${p.title}`,
        hint: p.year,
        action: () => setSelectedProject(p)
      }))
    ],
    [handleCopy, handleCopyResume, handleSetAccent, toggleTheme]
  );

  return (
    <>
      {showIntro && <IntroLoader onDone={handleIntroDone} />}
      <div className="bg-canvas" aria-hidden="true">
        <div className="bg-grid" />
        <div className="bg-orb orb-1" />
        <div className="bg-orb orb-2" />
        <div className="bg-meteors">
          <span className="bg-meteor m1" />
          <span className="bg-meteor m2" />
          <span className="bg-meteor m3" />
        </div>
        <div className="film-grain" />
      </div>
      <div ref={spotlightRef} className="cursor-spotlight" aria-hidden="true" />
      <div className="scroll-progress" style={{ width: `${progress}%` }} />

      <Navbar
        scrolled={scrolled}
        activeSection={activeSection}
        theme={theme}
        accent={accent}
        onToggleTheme={toggleTheme}
        onSetAccent={handleSetAccent}
        onOpenCmd={() => setCmdOpen(true)}
        onCopyResume={handleCopyResume}
      />

      <SectionRail activeSection={activeSection} />

      <main id="top">
        <Hero onCopy={handleCopy} onCopyResume={handleCopyResume} />
        <AboutSection />
        <FlagshipShowcase onSelectProject={setSelectedProject} />
        <PlaygroundSection />
        <ProjectsSection
          onSelectProject={setSelectedProject}
          skillFilter={skillFilter}
          onClearSkillFilter={() => setSkillFilter('')}
        />
        <SkillsAndJourney onPickSkill={handlePickSkill} />
        <ContactSection onCopy={handleCopy} onCopyResume={handleCopyResume} onToast={showToast} />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            © {new Date().getFullYear()} <strong>Abishek D</strong> · Engineered with React + Vite in Chennai.
          </div>
          <div className="footer-links">
            <a href={PORTFOLIO.profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={PORTFOLIO.profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${PORTFOLIO.profile.emailPersonal}`}>Email</a>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CommandPalette open={cmdOpen} commands={commands} onClose={() => setCmdOpen(false)} />

      <div className={`toast ${toast ? 'show' : ''}`} role="status" aria-live="polite">
        {toast}
      </div>
    </>
  );
}
