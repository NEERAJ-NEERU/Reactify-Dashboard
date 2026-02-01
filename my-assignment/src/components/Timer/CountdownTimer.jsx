import React, { useState, useEffect, useRef } from 'react';

const MS = 1000;

export default function CountdownTimer() {
  const [msLeft, setMsLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const endRef = useRef(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('countdown_state') || 'null');
    if (saved) {
      if (saved.status === 'running') {
        const passed = Date.now() - saved.lastUpdated;
        const newMs = Math.max(0, saved.remaining - passed);
        setMsLeft(newMs);
        if (newMs > 0) {
          setIsRunning(true);
          endRef.current = Date.now() + newMs;
        }
      } else {
        setMsLeft(saved.remaining);
        setIsRunning(false);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('countdown_state', JSON.stringify({ remaining: msLeft, status: isRunning ? 'running' : 'paused', lastUpdated: Date.now() }));
  }, [msLeft, isRunning]);

  useEffect(() => {
    if (!isRunning) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
      return;
    }

    intervalRef.current = setInterval(() => {
      const now = Date.now();
      const remain = Math.max(0, endRef.current - now);
      setMsLeft(remain);
      if (remain <= 0) {
        setIsRunning(false);
      }
    }, 50); // 50ms for reasonable precision

    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const start = (seconds) => {
    const ms = Math.max(0, seconds * MS);
    setMsLeft(ms);
    endRef.current = Date.now() + ms;
    setIsRunning(true);
  };

  const pause = () => setIsRunning(false);
  const resume = () => {
    if (msLeft <= 0) return;
    endRef.current = Date.now() + msLeft;
    setIsRunning(true);
  };
  const reset = () => { setIsRunning(false); setMsLeft(0); };

  const fmt = (ms) => {
    const total = Math.max(0, Math.floor(ms / 1000));
    const s = total % 60;
    const m = Math.floor(total / 60) % 60;
    const h = Math.floor(total / 3600);
    return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  };

  return (
    <div className="panel">
      <h2>Countdown Timer ⏱️</h2>
      <div className="timer-display">{fmt(msLeft)}</div>

      <div className="timer-controls">
        <button onClick={() => start(10)}>Start 10s</button>
        <button onClick={() => start(60)}>Start 1m</button>
        <button onClick={() => start(300)}>Start 5m</button>
      </div>

      <div className="timer-controls">
        {!isRunning && msLeft > 0 && <button onClick={resume}>Resume</button>}
        {isRunning && <button onClick={pause}>Pause</button>}
        <button onClick={reset}>Reset</button>
      </div>

      <p className="muted">State persists across refreshes.</p>
    </div>
  );
}
