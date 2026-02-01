import React, { useState, useMemo } from 'react';

export default function MultiProgressBar() {
  const [values, setValues] = useState([20, 50, 80]);

  const setAt = (i, v) => setValues(prev => prev.map((p, idx) => idx === i ? Math.max(0, Math.min(100, Number(v))) : p));

  const average = useMemo(() => Math.round(values.reduce((s, a) => s + a, 0) / values.length), [values]);

  return (
    <div className="panel">
      <h2>Multi Progress Bar 🧭</h2>
      <div className="bars">
        {values.map((v, i) => (
          <div key={i} className="sub">
            <input type="range" min="0" max="100" value={v} onChange={e => setAt(i, e.target.value)} />
            <div className="sub-bar">
              <div className={`fill ${v < 40 ? 'low' : 'high'}`} style={{ width: `${v}%` }} />
            </div>
            <div className="val">{v}%</div>
          </div>
        ))}
      </div>

      <div className="main-bar">
        <div className="label">Main ({average}%)</div>
        <div className="track">
          <div className="fill main" style={{ width: `${average}%` }} />
        </div>
      </div>

      <p className="muted">Change the sliders to see the main bar update in real-time.</p>
    </div>
  );
}
