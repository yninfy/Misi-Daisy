import { useState } from 'react';
import { useProgress } from './storage.js';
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
import { RATE } from './data.js';

const tot = (o) => Object.values(o).reduce((a, x) => a + x, 0);

export default function App() {
  const P = useProgress();
  const { g, up, reset, profile } = P;
  const r = useRoute();
  const [mo, setMo] = useState(null);
  const has = g.started || g.done.length > 0;
  const sh = Math.min(g.done.filter((x) => x < 4).length, 3);
  const nextN = [1, 2, 3, 4].find((n) => !g.done.includes(n));
  const mm = /^([mr])([1-4])$/.exec(r);
  const n = mm ? +mm[2] : 0;
  const locked = (mm && mm[1] === 'm' && n > 1 && !g.done.includes(n - 1)) || (mm && mm[1] === 'r' && !g.done.includes(n)) || (r === 'final' && !g.done.includes(4));
  const open = r === 'home' || r === 'profil';

  let v;
  if (r === 'profil') v = <Profile P={P} />;
  else if (!profile && !open) v = <Profile P={P} />;
  else if (locked) v = <MapPage g={g} up={up} />;
  else if (r === 'story') v = <Story name={profile && profile.name} />;
  else if (r === 'brief') v = <Brief />;
  else if (r === 'map') v = <MapPage g={g} up={up} />;
  else if (r === 'achievements') v = <Achievements g={g} profile={profile} />;
  else if (r === 'final') v = <Final g={g} up={up} profile={profile} />;
  else if (mm && mm[1] === 'm') v = <Mission key={r} n={n} g={g} up={up} />;
  else if (mm) v = <Recap n={n} g={g} up={up} />;
  else v = <Home has={has} up={up} openModal={setMo} profile={profile} />;

  const tab = locked ? 'map' : mm && mm[1] === 'm' ? 'play' : r === 'final' ? 'achievements' : r;
  const nav = [
    ['home', '🏠 Utama', () => go('home')],
    ['map', '🗺️ Peta Misi', () => go('map')],
    ['play', '🎮 Permainan', () => go(nextN ? 'm' + nextN : 'final')],
    ['achievements', '🏅 Pencapaian', () => go('achievements')],
  ];

  return (
    <div>
      <div className="bgl" style={{ '--d': g.done.length }} />
      <header>
        <b>🌀 Misi Daisy</b>
        <nav aria-label="Navigasi utama">
          {nav.map(([k, t, f]) => (
            <button key={k} className={'btn g s' + (tab === k ? ' cur' : '')} aria-current={tab === k ? 'page' : undefined} onClick={f}>{t}</button>
          ))}
          <button className="btn g s" onClick={() => setMo('teacher')}>👩‍🏫 Panduan Guru</button>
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
      {mo === 'teacher' && (
        <Modal close={() => setMo(null)}>
          <h2>👩‍🏫 Panduan Guru</h2>
          <p><b>Standard Pembelajaran 1.1.2:</b> Menyelesaikan sesuatu tugasan menggunakan teknik leraian dan menentukan langkah secara tertib.</p>
          <h3>Tujuan misi</h3>
          <ul>
            <li><b>Misi 1:</b> meleraikan tugasan besar kepada tiga bahagian dan menolak kad tidak berkaitan.</li>
            <li><b>Misi 2:</b> menyusun langkah berdasarkan kebergantungan logik.</li>
            <li><b>Misi 3:</b> menyemak pelan: mengesan tugasan tertinggal dan kesilapan urutan.</li>
            <li><b>Misi 4:</b> menggabungkan leraian dan urutan, serta menerangkan dengan kata-kata sendiri.</li>
          </ul>
          <h3>Soalan perbincangan</h3>
          <ul>
            <li>Apakah bezanya memecahkan tugasan dengan menyusun langkah?</li>
            <li>Adakah langkah yang boleh ditukar tempat? Mengapa?</li>
            <li>Apa berlaku jika satu tugasan kecil tertinggal?</li>
          </ul>
          <h3>Menilai jawapan terbuka</h3>
          <p>Cari: (1) tugasan besar dinyatakan dengan jelas, (2) sekurang-kurangnya dua tugasan kecil yang relevan, (3) urutan yang logik dengan sebab. Jangan menilai berdasarkan perkataan tertentu sahaja.</p>
          <h3>Rekod murid pada peranti ini</h3>
          {P.profiles.length === 0 && <p>Belum ada murid.</p>}
          {P.profiles.map((p) => {
            const d = P.progressOf(p.id);
            return (
              <div key={p.id} className="pn">
                <b>{p.avatar} {p.name}</b>{p.kelas ? ` (${p.kelas})` : ''}
                <br />Misi siap: {d.done.length}/4 · Percubaan semak: {tot(d.at)} · Petunjuk: {tot(d.hn)}
                <br /><b>Misi 4:</b> {d.ans.m4c || '(belum ada)'}
                <br /><b>Cabaran akhir:</b> {d.ans.final || '(belum ada)'}
                <br /><b>Refleksi kendiri:</b> {[1, 2, 3, 4].map((i) => `Misi ${i}: ${d.ans['rf' + i] ? RATE[d.ans['rf' + i]][1] : '-'}`).join(' · ')}
              </div>
            );
          })}
        </Modal>
      )}
    </div>
  );
}
