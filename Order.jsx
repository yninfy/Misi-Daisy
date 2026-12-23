import { useState } from 'react';
import { Hint } from './Common.jsx';
import { inc } from './storage.js';

// Aktiviti urutan: semakan berdasarkan kebergantungan (after), jadi urutan alternatif yang logik diterima.
export default function Order({ k, steps, init, onOk, up, hint, onBad, onUse }) {
  const [o, setO] = useState(init);
  const [msg, setMsg] = useState([]);
  const [bad, setBad] = useState([]);
  const [dr, setDr] = useState(null);
  const S = Object.fromEntries(steps.map((s) => [s.id, s]));
  const reset = () => { setMsg([]); setBad([]); };

  const mv = (i, d) => {
    const j = i + d;
    if (j < 0 || j >= o.length) return;
    const n = [...o];
    [n[i], n[j]] = [n[j], n[i]];
    setO(n);
    reset();
  };
  const drop = (i) => {
    if (dr == null || dr === i) return;
    const n = [...o];
    const [x] = n.splice(dr, 1);
    n.splice(i, 0, x);
    setO(n);
    setDr(null);
    reset();
  };
  const check = () => {
    inc(up, 'at', k);
    const m = [];
    const b = [];
    let tot = 0;
    let okc = 0;
    o.forEach((id, i) =>
      (S[id].after || []).forEach((p) => {
        tot += 1;
        if (o.indexOf(p) > i) { m.push(S[id].w[p]); b.push(id); } else okc += 1;
      })
    );
    up((s) => { if (!s.acc[k]) s.acc[k] = { c: okc, t: tot }; return s; });
    if (!m.length) onOk();
    else { setMsg(m.slice(0, 2)); setBad(b); if (onBad) onBad(k, hint); }
  };

  return (
    <div>
      <p>Susun langkah dengan butang ▲ ▼ atau seret kad.</p>
      <ol className="ol">
        {o.map((id, i) => (
          <li key={id} className={'st' + (bad.includes(id) ? ' bad' : '')} draggable onDragStart={() => setDr(i)} onDragOver={(e) => e.preventDefault()} onDrop={() => drop(i)}>
            <span className="num">{i + 1}</span>
            <span className="tx">{S[id].t}</span>
            <button className="mvb" aria-label={'Naikkan: ' + S[id].t} disabled={i === 0} onClick={() => mv(i, -1)}>▲</button>
            <button className="mvb" aria-label={'Turunkan: ' + S[id].t} disabled={i === o.length - 1} onClick={() => mv(i, 1)}>▼</button>
          </li>
        ))}
      </ol>
      {msg.map((m) => <p key={m} className="fb no">{m}</p>)}
      <div className="row">
        <button className="btn y" onClick={check}>✔ Semak Jawapan</button>
        <Hint k={k} text={hint} up={up} onUse={onUse} />
      </div>
    </div>
  );
}
