import { useState } from 'react';
import { useKelas, useProgress } from './storage.js';
import { go, useRoute } from './router.js';
import { Modal } from './Common.jsx';
import Home from './Home.jsx';
import Profile from './Profile.jsx';
import Story from './Story.jsx';
import Brief from './Brief.jsx';
import MapPage from './MapPage.jsx';
import Mission from './Mission.jsx';
import Recap from './Recap.jsx';
import Final from './Final.jsx';
import Achievements from './Achievements.jsx';
import Guru from './Guru.jsx';
import { RATE } from './data.js';

const tot = (o) => Object.values(o).reduce((a, x) => a + x, 0);

export default function App() {
  const P = useProgress();
  const [kelas, setKelas] = useKelas();
  const { g, up, reset, profile } = P;
  const r = useRoute();
  const [mo, setMo] = useState(null);
  const has = g.started || g.done.length > 0;
  const sh = Math.min(g.done.filter((x) => x < 4).length, 3);
  const mm = /^([mr])([1-4])$/.exec(r);
  const n = mm ? +mm[2] : 0;
  const locked = !kelas && ((mm && mm[1] === 'm' && n > 1 && !g.done.includes(n - 1)) || (mm && mm[1] === 'r' && !g.done.includes(n)) || (r === 'final' && !g.done.includes(4)));
  const open = r === 'home' || r === 'profil' || r === 'guru';

  let v;
  if (r === 'guru') v = <Guru P={P} kelas={kelas} setKelas={setKelas} />;
  else if (r === 'profil') v = <Profile P={P} />;
  else if (!profile && !open && !kelas) v = <Profile P={P} />;
  else if (locked) v = <MapPage g={g} up={up} all={kelas} />;
  else if (r === 'story') v = <Story name={profile && profile.name} />;
  else if (r === 'brief') v = <Brief />;
  else if (r === 'map') v = <MapPage g={g} up={up} all={kelas} />;
  else if (r === 'achievements') v = <Achievements g={g} profile={profile} />;
  else if (r === 'final') v = <Final g={g} up={up} profile={profile} />;
  else if (mm && mm[1] === 'm') v = <Mission key={r} n={n} g={g} up={up} />;
  else if (mm) v = <Recap n={n} g={g} up={up} />;
  else v = <Home has={has} done={g.done.length} up={up} openModal={setMo} profile={profile} />;

  const tab = locked || mm ? 'map' : r === 'final' ? 'achievements' : r;
  const nav = [
    ['home', '🏠 Utama', () => go('home')],
    ['map', '🗺️ Peta Misi', () => go('map')],
    ['achievements', '🏅 Pencapaian', () => go('achievements')],
    ['guru', '👩‍🏫 Zon Guru', () => go('guru')],
  ];

  return (
    <div>
      <div className="bgl" style={{ '--d': g.done.length }} />
      <header>
        <b>🌀 Misi Daisy</b>
        {kelas && <span className="tag">🎓 Mod Kelas</span>}
        <nav aria-label="Navigasi utama">
          {nav.map(([k, t, f]) => (
            <button key={k} className={'btn g s' + (tab === k ? ' cur' : '')} aria-current={tab === k ? 'page' : undefined} onClick={f}>{t}</button>
          ))}
        </nav>
        {profile && <button className="btn g s" onClick={() => go('profil')} aria-label={`Murid: ${profile.name}. Tukar murid`}>{profile.avatar} {profile.name}</button>}
        <span className="sh" aria-label={`${sh} daripada 3 serpihan kod`}>
          {[0, 1, 2].map((i) => <i key={i} className={i < sh ? 'on' : ''}>◆</i>)}
        </span>
      </header>
      <main>{v}</main>

      {mo === 'play' && (
        <Modal close={() => setMo(null)}>
          <h2>🎮 Panduan Bermain</h2>
          <ul>
            <li>Masukkan nama dan pilih avatar kamu. Kemajuan disimpan untuk setiap murid.</li>
            <li>Klik <b>Seterusnya</b> untuk membaca cerita.</li>
            <li>Tugasan leraian: klik kad, kemudian klik tajuk bahagian. Anda juga boleh seret kad.</li>
            <li>Tugasan urutan: gunakan butang ▲ ▼ atau seret kad.</li>
            <li>Tekan <b>Semak Jawapan</b>. Jika salah, baca penjelasan dan cuba lagi.</li>
            <li>Tekan <b>Petunjuk</b> jika perlu bantuan.</li>
          </ul>
        </Modal>
      )}
      {mo === 'learn' && (
        <Modal close={() => setMo(null)}>
          <h2>🧠 Apa yang Akan Kita Pelajari?</h2>
          <ul>
            <li><b>Teknik leraian:</b> memecahkan tugasan besar kepada tugasan kecil.</li>
            <li><b>Langkah tertib:</b> menyusun langkah mengikut urutan yang logik dan ada sebabnya.</li>
            <li>Menggabungkan kedua-duanya untuk menyelesaikan masalah.</li>
          </ul>
        </Modal>
      )}
      {mo === 'reset' && (
        <Modal close={() => setMo(null)}>
          <h2>Padam kemajuan{profile ? ` ${profile.name}` : ''}?</h2>
          <p>Semua misi, percubaan dan jawapan murid ini akan dipadam. Profil murid kekal. Tindakan ini tidak boleh dibatalkan.</p>
          <div className="row"><button className="btn dng" onClick={() => { reset(); setMo(null); go('home'); }}>Ya, padam</button></div>
        </Modal>
      )}
    </div>
  );
}
