import { useState } from 'react';
import { Say } from './Common.jsx';
import { go } from './router.js';
import { BEZA } from './data.js';
import { accOf } from './storage.js';

export const sum = (o, ...k) => k.reduce((a, x) => a + (o[x] || 0), 0);

const greet = (p, t) => (p ? `${p.name}, ${t[0].toLowerCase()}${t.slice(1)}` : t);

export default function Final({ g, up, profile }) {
  const [show, setShow] = useState(false);
  const [bz, setBz] = useState(null);
  const L = accOf(g, 'm1', 'm3a', 'm4a');
  const U = accOf(g, 'm2', 'm3b', 'm4b');
  const t = g.ans.final || '';
  return (
    <div>
      <h2>🏁 Rumusan Akhir</h2>
      <div className="pn c">
        {['Tugasan besar', 'Tugasan kecil', 'Langkah secara tertib', 'Penyelesaian'].map((x, i) => (
          <span key={x}><span className="chip">{x}</span>{i < 3 && ' → '}</span>
        ))}
      </div>
      <Say type m="proud" t={greet(profile, "Hari ini kamu telah menggunakan teknik leraian untuk memecahkan tugasan besar kepada tugasan kecil yang lebih mudah diurus. Kamu juga telah menentukan langkah secara tertib untuk menyelesaikannya.")} />
      <div className="pn">
        <h3>📊 Pencapaian</h3>
        <ul>
          <li><b>Leraian</b> (Misi 1, 3 bahagian 1, 4 bahagian 1): {sum(g.at, 'm1', 'm3a', 'm4a')} percubaan semak, {sum(g.hn, 'm1', 'm3a', 'm4a')} petunjuk. Subtugasan dikelaskan dengan betul (percubaan pertama): {L.c}/{L.t}.</li>
          <li><b>Langkah tertib</b> (Misi 2, 3 bahagian 2, 4 bahagian 2): {sum(g.at, 'm2', 'm3b', 'm4b')} percubaan semak, {sum(g.hn, 'm2', 'm3b', 'm4b')} petunjuk. Hubungan urutan dipenuhi (percubaan pertama): {U.c}/{U.t}.</li>
        </ul>
      </div>
      <div className="pn">
        <h3>🧠 Soalan pantas</h3>
        <p><b>{BEZA.q}</b></p>
        {BEZA.o.map((o, i) => (
          <button key={i} className={'opt' + (bz === BEZA.ok && i === BEZA.ok ? ' okopt' : bz === i && i !== BEZA.ok ? ' badopt' : '')} disabled={bz === BEZA.ok}
            onClick={() => { setBz(i); up((s) => { if (s.ans.beza === undefined) s.ans.beza = i === BEZA.ok ? 'betul' : 'salah'; return s; }); }}>{o}</button>
        ))}
        {bz !== null && <p className={'fb ' + (bz === BEZA.ok ? 'ok' : 'no')}>{bz === BEZA.ok ? BEZA.yes : BEZA.no}</p>}
      </div>
      <div className="pn">
        <h3>🚀 Cabaran Pemindahan</h3>
        <p>Kamu perlu menyediakan sudut bacaan kelas. Nyatakan tiga tugasan kecil dan susun langkah pelaksanaannya.</p>
        <textarea aria-label="Jawapan cabaran" value={t} placeholder="Tulis jawapan kamu di sini…"
          onChange={(e) => { const v = e.target.value; up((s) => { s.ans.final = v; return s; }); }} />
        <div className="row"><button className="btn y" disabled={t.trim().length < 15} onClick={() => setShow(true)}>👀 Tunjukkan Contoh Jawapan</button></div>
        {show && (
          <p className="hint"><b>Contoh:</b> Tugasan kecil: (1) mengosongkan dan membersihkan sudut, (2) menyusun rak dan buku, (3) menghias dan menampal peraturan. Langkah: bersihkan sudut → letak rak → susun buku → hias. Rak mesti diletakkan sebelum buku disusun.</p>
        )}
      </div>
      <div className="row">
        <button className="btn g" onClick={() => go('achievements')}>🏅 Lihat Pencapaian</button>
        <button className="btn g" onClick={() => go('map')}>🗺️ Ke Peta</button>
      </div>
    </div>
  );
}
