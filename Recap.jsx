import { Say, Tree } from './Common.jsx';
import { RATE, RC } from './data.js';
import { go } from './router.js';

export default function Recap({ n, g, up }) {
  const r = RC[n - 1];
  const sel = g.ans['rf' + n];
  const pick = (k) => up((s) => { s.ans['rf' + n] = k; return s; });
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
        <h3>🤔 Fikir sejenak</h3>
        <p>{r.q}</p>
        <h3>Bagaimana kefahaman kamu tentang misi ini?</h3>
        <div className="rate" role="radiogroup" aria-label="Tahap kefahaman">
          {Object.entries(RATE).map(([k, v]) => (
            <button key={k} role="radio" aria-checked={sel === k} className={'rt' + (sel === k ? ' on' : '')} onClick={() => pick(k)}>
              <span>{v[0]}</span>{v[1]}
            </button>
          ))}
        </div>
        {sel && <Say type m={RATE[sel][3]} t={RATE[sel][2]} />}
        {sel && sel !== 'faham' && <button className="btn g" onClick={() => go('m' + n)}>🔁 Ulang Misi Ini</button>}
      </div>
      <button className="btn y" onClick={() => go(n < 4 ? 'map' : 'final')}>{n < 4 ? '🗺️ Kembali ke Peta' : '🏁 Lihat Rumusan Akhir'}</button>
    </div>
  );
}
