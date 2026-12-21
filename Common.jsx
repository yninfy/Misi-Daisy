import { useState } from 'react';
import Daisy from './Daisy.jsx';
import { inc } from './storage.js';

export const Say = ({ m, t, w = 'Daisy' }) => (
  <div className="say">
    <Daisy m={m} s={90} />
    <div className="bub">
      <small>{w}</small>
      {t}
    </div>
  </div>
);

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
