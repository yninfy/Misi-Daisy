import Daisy from './Daisy.jsx';
import { go } from './router.js';

export default function Home({ has, up, openModal }) {
  return (
    <div className="hero">
      <Daisy m="worry" s={150} />
      <h1 className="gl">Misi Daisy:<br />Keluar dari Dunia Glitch</h1>
      <p className="mu">Asas Sains Komputer · Tingkatan 1 · Teknik Leraian dan Langkah Tertib</p>
      <div className="row c">
        <button className="btn y" onClick={() => { up((s) => { s.started = true; return s; }); go('story'); }}>🚀 Mulakan Pengembaraan</button>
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
