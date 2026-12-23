import { BADGES, NM } from './data.js';
import { sum } from './Final.jsx';
import { accOf } from './storage.js';

export default function Achievements({ g, profile }) {
  const L = accOf(g, 'm1', 'm3a', 'm4a');
  const U = accOf(g, 'm2', 'm3b', 'm4b');
  const sh = Math.min(g.done.filter((x) => x < 4).length, 3);
  return (
    <div>
      <h2>🏅 Pencapaian</h2>
      {profile && <p className="mu">{profile.avatar} {profile.name}{profile.kelas ? ` · ${profile.kelas}` : ''}</p>}
      <div className="pn c">
        <h3>Serpihan kod portal</h3>
        <div className="sh big" aria-label={`${sh} daripada 3 serpihan`}>
          {[0, 1, 2].map((i) => <i key={i} className={i < sh ? 'on' : ''}>◆</i>)}
        </div>
        <p>{g.done.length} / 4 misi selesai</p>
      </div>
      <div className="pn">
        <h3>Lencana</h3>
        <div className="badges">
          {BADGES.map(([ic, name, f]) => {
            const ok = f(g);
            return (
              <div key={name} className={'bdg' + (ok ? ' on' : '')} aria-label={name + (ok ? ' (diperoleh)' : ' (belum diperoleh)')}>
                <span>{ok ? ic : '🔒'}</span>{name}
              </div>
            );
          })}
        </div>
      </div>
      <div className="pn">
        <h3>Kemahiran</h3>
        <ul>
          <li><b>Leraian:</b> {sum(g.at, 'm1', 'm3a', 'm4a')} percubaan semak, {sum(g.hn, 'm1', 'm3a', 'm4a')} petunjuk. Subtugasan dikelaskan dengan betul pada percubaan pertama: {L.c}/{L.t}.</li>
          <li><b>Langkah tertib:</b> {sum(g.at, 'm2', 'm3b', 'm4b')} percubaan semak, {sum(g.hn, 'm2', 'm3b', 'm4b')} petunjuk. Hubungan urutan dipenuhi pada percubaan pertama: {U.c}/{U.t}.</li>
        </ul>
        <ul>
          {NM.map((m, i) => (
            <li key={m[0]}>{m[1]} Misi {i + 1}: {g.done.includes(i + 1) ? '✅ selesai' : '⬜ belum selesai'}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
