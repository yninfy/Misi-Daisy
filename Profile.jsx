import { useState } from 'react';
import { AVATARS } from './storage.js';
import { go } from './router.js';

export default function Profile({ P }) {
  const [name, setName] = useState('');
  const [kelas, setKelas] = useState('');
  const [av, setAv] = useState(AVATARS[0]);
  const [del, setDel] = useState(null);
  const curId = P.profile ? P.profile.id : null;

  const create = () => {
    if (name.trim().length < 2) return;
    P.addProfile({ name: name.trim(), kelas: kelas.trim(), avatar: av });
    go('story');
  };
  const pick = (p) => {
    P.switchProfile(p.id);
    const d = P.progressOf(p.id);
    go(d.done.length ? 'map' : 'home');
  };

  return (
    <div>
      <h2>👤 Siapa yang bermain?</h2>
      {P.profiles.length > 0 && (
        <div className="pn">
          <h3>Pilih nama kamu</h3>
          <div className="pf-list">
            {P.profiles.map((p) => {
              const d = P.progressOf(p.id);
              return (
                <div key={p.id}>
                  <button className={'pf' + (p.id === curId ? ' cur' : '')} onClick={() => pick(p)}>
                    <span className="av">{p.avatar}</span>
                    <span><b>{p.name}</b><small>{p.kelas || 'Tiada kelas'} · {d.done.length}/4 misi</small></span>
                  </button>
                  {del === p.id ? (
                    <div className="fb no">
                      Padam {p.name} dan semua kemajuannya?
                      <div className="row">
                        <button className="btn dng s" onClick={() => { P.removeProfile(p.id); setDel(null); }}>Ya, padam</button>
                        <button className="btn g s" onClick={() => setDel(null)}>Batal</button>
                      </div>
                    </div>
                  ) : (
                    <button className="btn g s" style={{ marginTop: 6 }} onClick={() => setDel(p.id)} aria-label={`Padam ${p.name}`}>🗑️ Padam</button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
      <div className="pn">
        <h3>Murid baharu</h3>
        <label htmlFor="nm">Nama</label>
        <input id="nm" className="tx" maxLength={20} value={name} onChange={(e) => setName(e.target.value)} placeholder="Contoh: Aisyah" />
        <label htmlFor="kl">Kelas (pilihan)</label>
        <input id="kl" className="tx" maxLength={14} value={kelas} onChange={(e) => setKelas(e.target.value)} placeholder="Contoh: 1 Amanah" />
        <label>Pilih avatar</label>
        <div className="avs" role="radiogroup" aria-label="Avatar">
          {AVATARS.map((a) => (
            <button key={a} role="radio" aria-checked={a === av} className={a === av ? 'on' : ''} onClick={() => setAv(a)} aria-label={`Avatar ${a}`}>{a}</button>
          ))}
        </div>
        <div className="row">
          <button className="btn y" disabled={name.trim().length < 2} onClick={create}>🚀 Mula Bermain</button>
          <button className="btn g" onClick={() => go('home')}>Kembali</button>
        </div>
        <p className="mu">Nama dan kemajuan disimpan pada peranti dan pelayar ini sahaja.</p>
      </div>
    </div>
  );
}
