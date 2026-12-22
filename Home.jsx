import Daisy from './Daisy.jsx';
import { go } from './router.js';

export default function Home({ has, up, openModal, profile }) {
  const start = () => {
    if (!profile) { go('profil'); return; }
    up((s) => { s.started = true; return s; });
    go('story');
  };
  return (
    <div className="hero">
      <Daisy m="happy" s={150} />
      <h1 className="gl">Misi Daisy:<br />Keluar dari Dunia Glitch</h1>
      <p className="mu">Asas Sains Komputer · Tingkatan 1 · Teknik Leraian dan Langkah Tertib</p>
      {profile && (
        <div className="greet">
          <div className="gav">{profile.avatar}</div>
          <div className="gh">Hai,</div>
          <div className="gn">{profile.name}</div>
          <button className="btn g s" onClick={() => go('profil')}>Tukar murid</button>
        </div>
      )}
      <div className="row c">
        <button className="btn y" onClick={start}>🚀 Mulakan Pengembaraan</button>
        {has && <button className="btn" onClick={() => go('map')}>▶ Sambung Permainan</button>}
      </div>
      <div className="row c">
        <button className="btn g" onClick={() => openModal('play')}>🎮 Panduan Bermain</button>
        <button className="btn g" onClick={() => openModal('learn')}>🧠 Apa yang Akan Kita Pelajari?</button>
        {has && <button className="btn g" onClick={() => openModal('reset')}>🔄 Mula Semula</button>}
      </div>
    </div>
  );
}
