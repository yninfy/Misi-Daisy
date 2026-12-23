import { useState } from 'react';
import { Hint } from './Common.jsx';
import { inc } from './storage.js';

// Aktiviti leraian: letakkan kad tugasan kecil pada bahagian yang sesuai.
export default function Bins({ k, bins, items, onOk, up, hint, onBad, onUse }) {
  const [loc, setLoc] = useState({});
  const [sel, setSel] = useState(null);
  const [bad, setBad] = useState([]);
  const [msg, setMsg] = useState('');
  const [dr, setDr] = useState(null);

  const put = (b, id) => {
    if (id == null) return;
    setLoc({ ...loc, [id]: b });
    setSel(null);
    setBad([]);
    setMsg('');
  };
  const back = (id) => {
    const l = { ...loc };
    delete l[id];
    setLoc(l);
    setBad([]);
  };
  const chip = (i, placed) => (
    <button
      key={i.id}
      draggable
      className={'card' + (sel === i.id ? ' sel' : '') + (bad.includes(i.id) ? ' bad' : '')}
      onDragStart={() => setDr(i.id)}
      onClick={() => (placed ? back(i.id) : setSel(sel === i.id ? null : i.id))}
      aria-label={i.t + (placed ? ' (klik untuk keluarkan)' : ' (klik untuk pilih)')}
    >
      {i.t}
    </button>
  );
  const check = () => {
    if (items.some((i) => loc[i.id] == null)) {
      setMsg('Letakkan semua kad dahulu.');
      return;
    }
    inc(up, 'at', k);
    const b = items.filter((i) => loc[i.id] !== i.b).map((i) => i.id);
    up((s) => { if (!s.acc[k]) s.acc[k] = { c: items.length - b.length, t: items.length }; return s; });
    if (!b.length) onOk();
    else {
      setBad(b);
      if (onBad) onBad(k, hint);
      setMsg(`${b.length} kad belum tepat (bertanda merah). Fikir: kad ini membantu bahagian yang mana? Kad yang tidak berkaitan perlu diketepikan.`);
    }
  };

  return (
    <div>
      <p>Klik kad untuk memilih, kemudian klik tajuk bahagian. Atau seret kad ke bahagian.</p>
      <div className="cards" aria-label="Kad tugasan">
        {items.filter((i) => loc[i.id] == null).map((i) => chip(i, false))}
      </div>
      <div className="bins">
        {bins.map((n, bi) => (
          <div key={n} className="bin" onDragOver={(e) => e.preventDefault()} onDrop={() => { put(bi, dr); setDr(null); }}>
            <button className="bt" onClick={() => put(bi, sel)}>{n}</button>
            <div className="binc">{items.filter((i) => loc[i.id] === bi).map((i) => chip(i, true))}</div>
          </div>
        ))}
      </div>
      {msg && <p className="fb no">{msg}</p>}
      <div className="row">
        <button className="btn y" onClick={check}>✔ Semak Jawapan</button>
        <Hint k={k} text={hint} up={up} onUse={onUse} />
      </div>
    </div>
  );
}
