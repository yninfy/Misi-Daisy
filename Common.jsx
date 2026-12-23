import { useEffect, useRef, useState } from 'react';
import Daisy from './Daisy.jsx';
import { inc } from './storage.js';

export function Say({ m, t, w = 'Daisy', type = false, skip = 0, onDone, size = 90, stack = false }) {
  const [n, setN] = useState(type ? 0 : t.length);
  const idRef = useRef(null);
  const finish = () => {
    clearInterval(idRef.current);
    setN(t.length);
    if (onDone) onDone();
  };

  // Kesan menaip: huruf muncul satu demi satu setiap kali teks bertukar.
  useEffect(() => {
    if (!type) { setN(t.length); return undefined; }
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setN(t.length); if (onDone) onDone(); return undefined; }
    setN(0);
    let i = 0;
    idRef.current = setInterval(() => {
      i += 1;
      setN(i);
      if (i >= t.length) { clearInterval(idRef.current); if (onDone) onDone(); }
    }, t.length > 120 ? 14 : 26);
    return () => clearInterval(idRef.current);
  }, [t, type]);

  // Langkau: butang dari luar (skip bertambah) menunjukkan teks penuh serta-merta.
  useEffect(() => { if (skip) finish(); }, [skip]);

  const typing = type && n < t.length;
  return (
    <div className={'say' + (stack ? ' stack' : '')}>
      <Daisy m={m} s={size} />
      <div className="bub" onClick={() => typing && finish()} style={typing ? { cursor: 'pointer' } : undefined}>
        <small>{w}</small>
        <div style={{ position: 'relative' }}>
          <span style={{ visibility: 'hidden' }} aria-hidden="true">{t}</span>
          <span style={{ position: 'absolute', left: 0, top: 0 }} aria-hidden="true">{t.slice(0, n)}</span>
          <span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{t}</span>
        </div>
      </div>
    </div>
  );
}

export function Popup({ m, t, ok, onClose }) {
  const done = useRef(false);
  const close = () => {
    if (done.current) return;
    done.current = true;
    onClose();
  };
  useEffect(() => {
    const id = setTimeout(close, ok ? 1700 : Math.max(2600, t.length * 55));
    const key = (e) => { if (e.key === 'Escape' || e.key === 'Enter') close(); };
    window.addEventListener('keydown', key);
    return () => { clearTimeout(id); window.removeEventListener('keydown', key); };
  }, []);
  return (
    <div className="pop-ov" role="alert" onClick={close}>
      <div className={'pop-card ' + (ok ? 'ok' : 'no')}>
        <Daisy m={m} s={190} />
        <p>{t}</p>
        <small>Klik untuk teruskan</small>
      </div>
    </div>
  );
}

export function Hint({ k, text, up, onUse }) {
  const [s, setS] = useState(false);
  return (
    <div>
      <button
        className="btn g s"
        onClick={() => {
          if (!s) inc(up, 'hn', k);
          setS(true);
          if (onUse) onUse();
        }}
      >
        💡 Petunjuk
      </button>
      {s && <p className="hint">{text}</p>}
    </div>
  );
}

export const Tree = ({ r, k }) => (
  <div className="tree">
    <span className="r">{r}</span>
    <div className="ln" />
    <div className="k">
      {k.map((x) => (
        <span key={x}>{x}</span>
      ))}
    </div>
  </div>
);

export const Modal = ({ close, children }) => (
  <div className="modal" role="dialog" aria-modal="true">
    <div>
      {children}
      <div className="row">
        <button className="btn" onClick={close}>Tutup</button>
      </div>
    </div>
  </div>
);

export const Scene = ({ ic, ok }) => (
  <div className={'scn' + (ok ? '' : ' off')} aria-hidden="true">
    <div className="fl" />
    <div className="big">{ic}</div>
    {!ok &&
      [18, 46, 72].map((t, i) => (
        <div key={t} className="gb" style={{ top: t + '%', left: 10 + i * 28 + '%', width: 60 + i * 40, animationDelay: i * 0.6 + 's' }} />
      ))}
  </div>
);
