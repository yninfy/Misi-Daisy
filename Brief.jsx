import { Tree } from './Common.jsx';
import { go } from './router.js';

export default function Brief() {
  return (
    <div>
      <h2>📡 Taklimat Ringkas</h2>
      <div className="pn">
        <p><b>Teknik leraian</b> ialah memecahkan sesuatu tugasan yang besar kepada beberapa tugasan kecil supaya lebih mudah diselesaikan.</p>
        <h3>Contoh</h3>
        <Tree r="Mengemas bilik darjah" k={['Menyusun meja', 'Menyapu lantai', 'Mengosongkan tong sampah']} />
      </div>
      <div className="pn">
        <p>Tugasan kecil juga perlu dilaksanakan <b>mengikut urutan yang sesuai</b>.</p>
        <div className="c">
          <span className="chip">1. Mengangkat kerusi</span> → <span className="chip">2. Menyapu lantai</span> → <span className="chip">3. Menyusun semula kerusi</span>
        </div>
        <p>Jika lantai disapu sebelum kerusi diangkat, kotoran di bawah kerusi tertinggal. Setiap langkah ada sebab!</p>
      </div>
      <button className="btn y" onClick={() => go('map')}>🗺️ Buka Peta Misi</button>
    </div>
  );
}
