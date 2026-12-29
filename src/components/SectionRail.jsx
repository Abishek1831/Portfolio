const RAIL_ITEMS = [
  { id: 'top', label: 'Intro' },
  { id: 'about', label: 'Philosophy' },
  { id: 'flagships', label: 'Flagships' },
  { id: 'playground', label: 'Lab' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Stack' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' }
];

export default function SectionRail({ activeSection }) {
  return (
    <aside className="section-rail" aria-label="Section navigation rail">
      {RAIL_ITEMS.map((item) => {
        const isActive = (activeSection || 'top') === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`rail-dot ${isActive ? 'active' : ''}`}
            aria-label={`Jump to ${item.label}`}
          >
            <span className="rail-label">{item.label}</span>
          </a>
        );
      })}
    </aside>
  );
}
