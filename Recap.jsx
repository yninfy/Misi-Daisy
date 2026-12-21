import { Say, Tree } from './Common.jsx';
import { RC } from './data.js';
import { go } from './router.js';

export default function Recap({ n, g, up }) {
  const r = RC[n - 1];
  return (
    <div>
      <h2>📓 Log Misi Daisy: Misi {n}</h2>
      <div className="pn">
        <p><b>Tugasan besar:</b> {r.big}</p>
        {r.tree ? (
          <Tree r={r.big} k={r.k} />
        ) : (
          <>
            <p><b>Langkah tertib:</b></p>
            <div>{r.k.map((x, i) => <span key={x} className="chip">{i + 1}. {x}</span>)}</div>
          </>
        )}
      </div>
      <Say type m={r.m} t={r.ex} />
      <div className="pn">
        <h3>🤔 Refleksi</h3>
        <p>{r.q}</p>
        <textarea aria-label="Jawapan refleksi" style={{ minHeight: 80 }} placeholder="Jawapan kamu (pilihan)" value={g.ans['r' + n] || ''}
          onChange={(e) => { const v = e.target.value; up((s) => { s.ans['r' + n] = v; return s; }); }} />
      </div>
      <button className="btn y" onClick={() => go(n < 4 ? 'map' : 'final')}>{n < 4 ? '🗺️ Kembali ke Peta' : '🏁 Lihat Rumusan Akhir'}</button>
    </div>
  );
}
