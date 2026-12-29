import { useEffect, useMemo, useRef, useState } from 'react';

export default function CommandPalette({ open, commands, onClose }) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q
      ? commands.filter((c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q))
      : commands;
  }, [commands, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    setSelected(0);
  }, [query]);

  if (!open) return null;

  function handleKeyDown(e) {
    if (!filtered.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelected((s) => (s + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelected((s) => (s - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      onClose();
      filtered[selected]?.action();
    }
  }

  return (
    <div className="overlay open" role="dialog" aria-modal="true" aria-label="Command Palette" onClick={onClose}>
      <div className="cmd-box" onClick={(e) => e.stopPropagation()}>
        <input
          ref={inputRef}
          className="cmd-input"
          type="text"
          placeholder="Jump to a section, project, or action…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          autoComplete="off"
        />
        <div className="cmd-list">
          {filtered.length ? (
            filtered.map((c, i) => (
              <button
                key={c.label}
                className={`cmd-item ${i === selected ? 'selected' : ''}`}
                onClick={() => {
                  onClose();
                  c.action();
                }}
              >
                <span>{c.label}</span>
                <span>{c.hint}</span>
              </button>
            ))
          ) : (
            <div className="cmd-empty">No matching commands</div>
          )}
        </div>
      </div>
    </div>
  );
}
