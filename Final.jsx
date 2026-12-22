import { useState } from 'react';
import { Say } from './Common.jsx';
import { go } from './router.js';

export const sum = (o, ...k) => k.reduce((a, x) => a + (o[x] || 0), 0);

const greet = (p, t) => (p ? `${p.name}, ${t[0].toLowerCase()}${t.slice(1)}` : t);

export default function Final({ g, up, profile }) {
  const [show, setShow] = useState(false);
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
          <li><b>Leraian</b> (Misi 1, 3 bahagian 1, 4 bahagian 1): {sum(g.at, 'm1', 'm3a', 'm4a')} percubaan semak, {sum(g.hn, 'm1', 'm3a', 'm4a')} petunjuk.</li>
          <li><b>Langkah tertib</b> (Misi 2, 3 bahagian 2, 4 bahagian 2): {sum(g.at, 'm2', 'm3b', 'm4b')} percubaan semak, {sum(g.hn, 'm2', 'm3b', 'm4b')} petunjuk.</li>
        </ul>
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
