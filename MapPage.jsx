import { useEffect, useState } from 'react';
import Daisy, { daisySrc } from './Daisy.jsx';
import { NM } from './data.js';
import { go } from './router.js';

const PT = [[130, 310], [390, 140], [650, 310], [880, 140]];
const COL = ['#35e0f0', '#a67bff', '#ffd23f', '#4ade80'];
const seg = (a, b) => {
  const m = (a[0] + b[0]) / 2;
  return `M${a[0]} ${a[1]} C${m} ${a[1]} ${m} ${b[1]} ${b[0]} ${b[1]}`;
};

export default function MapPage({ g, up, all }) {
  const cur = NM.findIndex((_, i) => !g.done.includes(i + 1));
  const open = (i) => all || i === 0 || g.done.includes(i);
  // Daisy berjalan dari kedudukan terakhir (g.pos) ke misi semasa.
  const target = Math.min(cur > -1 ? cur : 3, 3);
  const [from] = useState(g.pos == null ? 0 : g.pos);
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const walking = from !== target && !reduce;
  useEffect(() => { if (up && g.pos !== target) up((s) => { s.pos = target; return s; }); }, [target]);

  // Selepas Daisy sampai di checkpoint, dia bertanya sama ada murid mahu memulakan misi.
  const [ask, setAsk] = useState(false);
  useEffect(() => {
    if (cur < 0 || (!walking && g.done.length > 0)) return undefined;
    const id = setTimeout(() => setAsk(true), walking ? 2900 : 600);
    return () => clearTimeout(id);
  }, []);
  useEffect(() => {
    if (!ask) return undefined;
    const k = (e) => { if (e.key === 'Escape') setAsk(false); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [ask]);
  return (
    <div>
      <h2>🗺️ Peta Misi</h2>
      <p>Klik kawasan yang bercahaya. Selesaikan misi untuk membuka kawasan seterusnya.</p>
      <div className="pn" style={{ padding: 8 }}>
        <svg viewBox="0 0 1010 450" style={{ width: '100%', display: 'block' }} role="group" aria-label="Peta dunia glitch">
          <defs>
            <filter id="gw"><feGaussianBlur stdDeviation="6" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          </defs>
          {PT.map((p, i) => (
            <ellipse key={'e' + i} cx={p[0]} cy={p[1] + 30} rx="130" ry="62" fill={g.done.includes(i + 1) ? COL[i] : '#2a2270'} opacity={g.done.includes(i + 1) ? 0.28 : 0.5} />
          ))}
          {PT.slice(0, 3).map((p, i) => (
            <g key={'s' + i}>
              <path d={seg(p, PT[i + 1])} fill="none" stroke="#554c9c" strokeWidth="6" strokeDasharray="4 14" strokeLinecap="round" />
              {g.done.includes(i + 1) && <path d={seg(p, PT[i + 1])} fill="none" stroke="#35e0f0" strokeWidth="7" strokeLinecap="round" filter="url(#gw)" />}
            </g>
          ))}
          {PT.map((p, i) => {
            const d = g.done.includes(i + 1);
            const o = open(i);
            const col = d ? '#4ade80' : o ? '#35e0f0' : '#554c9c';
            const enter = () => o && go('m' + (i + 1));
            return (
              <g key={i} className="mapn" tabIndex={o ? 0 : -1} role="button" opacity={o ? 1 : 0.55} onClick={enter}
                aria-label={`Misi ${i + 1}: ${NM[i][0]}${d ? ' (selesai)' : o ? '' : ' (terkunci)'}`}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); enter(); } }}>
                <circle className="nc" cx={p[0]} cy={p[1]} r="56" fill="#17114a" stroke={col} strokeWidth="4" filter={o ? 'url(#gw)' : undefined} />
                <text x={p[0]} y={p[1]} textAnchor="middle" dominantBaseline="central" fontSize="50">{o ? NM[i][1] : '🔒'}</text>
                <text x={p[0]} y={p[1] + 86} textAnchor="middle" fill="#fff" fontSize="23" fontWeight="700">{`Misi ${i + 1}: ${NM[i][0]}`}</text>
                <text x={p[0]} y={p[1] + 112} textAnchor="middle" fill={d ? '#4ade80' : '#ffd23f'} fontSize="19">{d ? '✔ Selesai' : NM[i][2]}</text>
              </g>
            );
          })}
          {(() => {
            const T = PT[target];
            const P0 = PT[walking ? from : target];
            const img = daisySrc(cur === -1 ? 'cheer' : 'happy');
            const pic = (cls) => (
              <g transform="translate(-35 -135)"><image className={cls} href={img} width="70" height="71" /></g>
            );
            const m = (T[0] - P0[0]) / 2;
            const rel = `M0 0 C${m} 0 ${m} ${T[1] - P0[1]} ${T[0] - P0[0]} ${T[1] - P0[1]}`;
            return (
              <g transform={`translate(${P0[0]} ${P0[1]})`}>
                {walking && <animateMotion dur="2.8s" path={rel} fill="freeze" />}
                {pic(walking ? 'walk' : 'daisy')}
              </g>
            );
          })()}
        </svg>
      </div>
      {g.done.length === 4 && (
        <div className="row"><button className="btn y" onClick={() => go('final')}>🏁 Rumusan Akhir</button></div>
      )}
      {ask && cur > -1 && (
        <div className="pop-ov ask" role="dialog" aria-modal="true" aria-label="Mulakan misi">
          <div className="pop-card ok">
            <Daisy m="determined" s={170} />
            <p>Kita sudah sampai di {NM[cur][0]}! Nak mula Misi {cur + 1}?</p>
            <div className="row c">
              <button className="btn y" autoFocus onClick={() => go('m' + (cur + 1))}>▶ Jom mula!</button>
              <button className="btn g" onClick={() => setAsk(false)}>Nanti dulu</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
