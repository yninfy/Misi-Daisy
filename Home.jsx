import { Say } from './Common.jsx';
import { go } from './router.js';

export default function Home({ has, done, up, openModal, profile }) {
  const start = () => {
    if (!profile) { go('profil'); return; }
    up((s) => { s.started = true; return s; });
    go('story');
  };

  // Daisy menyapa mengikut keadaan murid
  let mood = 'happy';
  let hello = 'Hai! Saya Daisy. Siapa nama kamu? Masukkan nama dahulu ya.';
  if (profile && done >= 4) {
    mood = 'cheer';
    hello = `Hebat, ${profile.name}! Semua misi sudah siap. Mahu main semula atau lihat pencapaian kamu?`;
  } else if (profile && has) {
    hello = `Selamat kembali, ${profile.name}! Kamu sudah siapkan ${done} daripada 4 misi. Jom sambung!`;
  } else if (profile) {
    hello = `Hai, ${profile.name}! Saya Daisy. Dunia ini rosak dan saya perlukan bantuan kamu. Jom pulihkan!`;
  }

  return (
    <div className="hero">
      <Say stack type size={170} m={mood} t={hello} />
      <h1 className="gl">Misi Daisy:<br />Keluar dari Dunia Glitch</h1>
      <p className="mu">Asas Sains Komputer · Tingkatan 1 · Teknik Leraian dan Langkah Tertib</p>
      <div className="row c">
        {has && done < 4 ? (
          <button className="btn y" onClick={() => go('map')}>▶ Sambung Permainan</button>
        ) : done >= 4 ? (
          <button className="btn y" onClick={() => go('achievements')}>🏅 Lihat Pencapaian</button>
        ) : (
          <button className="btn y" onClick={start}>🚀 Mulakan Pengembaraan</button>
        )}
      </div>
      <div className="linkrow">
        <button className="lk" onClick={() => openModal('play')}>❓ Cara bermain</button>
        {profile && <button className="lk" onClick={() => go('profil')}>👤 Tukar murid</button>}
        {has && <button className="lk" onClick={() => openModal('reset')}>🔄 Mula semula</button>}
      </div>
    </div>
  );
}
