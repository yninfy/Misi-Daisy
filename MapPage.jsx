import { daisySrc } from './Daisy.jsx';
import { NM } from './data.js';
import { go } from './router.js';

const PT = [[130, 310], [390, 140], [650, 310], [880, 140]];
const COL = ['#35e0f0', '#a67bff', '#ffd23f', '#4ade80'];
const seg = (a, b) => {
  const m = (a[0] + b[0]) / 2;
  return `M${a[0]} ${a[1]} C${m} ${a[1]} ${m} ${b[1]} ${b[0]} ${b[1]}`;
};

export default function MapPage({ g }) {
  const cur = NM.findIndex((_, i) => !g.done.includes(i + 1));
  const open = (i) => i === 0 || g.done.includes(i);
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
          {cur > -1 && (
            <g transform={`translate(${PT[cur][0] - 34} ${PT[cur][1] - 135})`}>
              {daisySrc('happy') && <image className="daisy" href={daisySrc('happy')} width="60" height="73" />}
            </g>
          )}
        </svg>
      </div>
      {g.done.length === 4 && (
        <div className="row"><button className="btn y" onClick={() => go('final')}>🏁 Rumusan Akhir</button></div>
      )}
    </div>
  );
}
