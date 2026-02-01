import React, { useState, useMemo } from 'react';

const SAMPLE = [
  'Alice Johnson', 'Bob Smith', 'Charlie Daniels', 'Diana Prince', 'Eve Torres', 'Frank Li', 'Grace Hopper'
];

export default function SearchList() {
  const [q, setQ] = useState('');

  const filtered = useMemo(() => {
    if (!q.trim()) return SAMPLE;
    return SAMPLE.filter(n => n.toLowerCase().includes(q.toLowerCase()));
  }, [q]);

  const getHighlightedText = (text, highlight) => {
    if (!highlight.trim()) return text;
    const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
    return (
      <span>
        {parts.map((part, i) => (
          part.toLowerCase() === highlight.toLowerCase()
            ? <b key={i} className="hl">{part}</b>
            : <span key={i}>{part}</span>
        ))}
      </span>
    );
  };

  return (
    <div className="panel">
      <h2>Live Search 🔎</h2>
      <input placeholder="Search names..." value={q} onChange={e => setQ(e.target.value)} />
      <p className="muted">Results: {filtered.length}</p>
      <ul className="search-list">
        {filtered.map((name, i) => (
          <li key={i}>{getHighlightedText(name, q)}</li>
        ))}
      </ul>
    </div>
  );
}
