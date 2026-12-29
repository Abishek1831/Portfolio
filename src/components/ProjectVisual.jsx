export default function ProjectVisual({ visual, index, badge, rows }) {
  return (
    <div className={`project-visual vis-${visual}`}>
      <span className="vis-index">{index}</span>
      <span className="vis-badge">{badge}</span>

      {/* Bespoke animated background motif per project category */}
      {visual === 'slicktrace' && (
        <svg className="vis-bg-svg radar-svg" viewBox="0 0 220 220" aria-hidden="true">
          <circle cx="110" cy="110" r="88" />
          <circle cx="110" cy="110" r="58" />
          <circle cx="110" cy="110" r="28" />
          <line x1="110" y1="22" x2="110" y2="198" />
          <line x1="22" y1="110" x2="198" y2="110" />
          <path className="radar-sweep" d="M110 110 L110 22 A88 88 0 0 1 186 66 Z" />
          <circle className="radar-ping" cx="144" cy="82" r="4" />
        </svg>
      )}

      {visual === 'bus' && (
        <svg className="vis-bg-svg route-svg" viewBox="0 0 360 180" aria-hidden="true">
          <path className="route-line" d="M24 140 C 90 120, 120 40, 200 72 S 300 128, 336 48" />
          <circle className="route-stop" cx="24" cy="140" r="5" />
          <circle className="route-stop" cx="148" cy="64" r="5" />
          <circle className="route-stop" cx="268" cy="96" r="5" />
          <circle className="route-stop active" cx="336" cy="48" r="6" />
        </svg>
      )}

      {visual === 'civic' && (
        <svg className="vis-bg-svg ward-svg" viewBox="0 0 320 160" aria-hidden="true">
          <rect x="24" y="20" width="76" height="54" rx="8" />
          <rect x="112" y="20" width="96" height="54" rx="8" className="ward-active" />
          <rect x="220" y="20" width="76" height="54" rx="8" />
          <rect x="24" y="86" width="128" height="54" rx="8" />
          <rect x="164" y="86" width="132" height="54" rx="8" className="ward-soft" />
        </svg>
      )}

      {(visual === 'fraudlens' || visual === 'carebridge') && (
        <svg className="vis-bg-svg graph-svg" viewBox="0 0 360 160" aria-hidden="true">
          <path d="M40 80 L130 40 L230 115 L320 60" className="graph-path" />
          <path d="M40 80 L130 120 L230 45 L320 60" className="graph-path soft" />
          <circle cx="40" cy="80" r="5" />
          <circle cx="130" cy="40" r="6" />
          <circle cx="130" cy="120" r="4" />
          <circle cx="230" cy="45" r="5" />
          <circle cx="230" cy="115" r="6" />
          <circle cx="320" cy="60" r="7" />
        </svg>
      )}

      <div className="vis-mock">
        {rows.map(([label, val, tone]) => (
          <div key={label} className="vis-row">
            <span>{label}</span>
            <span className={`tag-${tone}`}>{val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
