import { Fragment, useState } from 'react';
import { RATE } from './data.js';

// ===== PIN guru (kawalan ringkas, bukan keselamatan sebenar) =====
const PIN_KEY = 'misi-daisy-pin';
let memPin = null;
let unlocked = false;
const getPin = () => { try { return localStorage.getItem(PIN_KEY) || memPin; } catch (e) { return memPin; } };
const setPin = (p) => { memPin = p; try { localStorage.setItem(PIN_KEY, p); } catch (e) { /* guna memori */ } };

function Gate({ onOk }) {
  const existing = getPin();
  const [v, setV] = useState('');
  const [v2, setV2] = useState('');
  const [err, setErr] = useState('');
  const [help, setHelp] = useState(false);
  const submit = () => {
    if (existing) {
      if (v === existing) { unlocked = true; onOk(); } else setErr('PIN salah. Cuba lagi.');
      return;
    }
    if (!/^\d{4}$/.test(v)) { setErr('PIN mesti 4 digit nombor.'); return; }
    if (v !== v2) { setErr('Kedua-dua PIN tidak sama.'); return; }
    setPin(v); unlocked = true; onOk();
  };
  const key = (e) => { if (e.key === 'Enter') submit(); };
  return (
    <div className="pn" style={{ maxWidth: 460, margin: '0 auto' }}>
      <h2>🔒 Zon Guru</h2>
      <p>{existing ? 'Masukkan PIN guru untuk melihat kemajuan murid.' : 'Tetapkan PIN 4 digit untuk Zon Guru. Ingat PIN ini.'}</p>
      <label htmlFor="pin">{existing ? 'PIN' : 'PIN baharu'}</label>
      <input id="pin" className="tx" type="password" inputMode="numeric" maxLength={4} value={v} onChange={(e) => setV(e.target.value.replace(/\D/g, ''))} onKeyDown={key} />
      {!existing && (
        <>
          <label htmlFor="pin2">Ulang PIN</label>
          <input id="pin2" className="tx" type="password" inputMode="numeric" maxLength={4} value={v2} onChange={(e) => setV2(e.target.value.replace(/\D/g, ''))} onKeyDown={key} />
        </>
      )}
      {err && <p className="fb no">{err}</p>}
      <div className="row"><button className="btn y" onClick={submit}>{existing ? 'Buka' : 'Tetapkan PIN'}</button></div>
      {existing && <button className="btn g s" onClick={() => setHelp(!help)}>Lupa PIN?</button>}
      {help && <p className="hint">Buka Console pelayar (tekan F12), taip <b>localStorage.removeItem('misi-daisy-pin')</b> dan tekan Enter. Kemudian muat semula laman.</p>}
    </div>
  );
}

// ===== Papan Kemajuan =====
const sum = (o, ...k) => k.reduce((a, x) => a + (o[x] || 0), 0);
const ACT = { m1: 'Misi 1 (leraian)', m2: 'Misi 2 (urutan)', m3a: 'Misi 3 bhg 1 (tugasan tertinggal)', m3b: 'Misi 3 bhg 2 (urutan)', m4a: 'Misi 4 bhg 1 (leraian)', m4b: 'Misi 4 bhg 2 (urutan)' };

function info(d) {
  const done = d.done.length;
  const tries = sum(d.at, ...Object.keys(d.at));
  const maxTry = Math.max(0, ...Object.values(d.at));
  const ulang = [1, 2, 3, 4].some((i) => d.ans['rf' + i] === 'ulang');
  return {
    done, tries,
    status: done === 4 ? 'Siap' : d.started || done || tries ? 'Sedang bermain' : 'Belum mula',
    help: maxTry >= 4 ? `banyak percubaan dalam satu aktiviti (${maxTry}×)` : ulang ? 'memilih "Perlu ulang"' : '',
    lt: sum(d.at, 'm1', 'm3a', 'm4a'), lh: sum(d.hn, 'm1', 'm3a', 'm4a'),
    ut: sum(d.at, 'm2', 'm3b', 'm4b'), uh: sum(d.hn, 'm2', 'm3b', 'm4b'),
  };
}

const esc = (s) => {
  let t = String(s == null ? '' : s).replace(/\r?\n/g, ' ');
  if (/^[=+\-@]/.test(t)) t = "'" + t;
  return `"${t.replace(/"/g, '""')}"`;
};

function Board({ P }) {
  const [kelas, setKelas] = useState('');
  const [open, setOpen] = useState(null);
  const rows = P.profiles.filter((p) => !kelas || p.kelas === kelas).map((p) => { const d = P.progressOf(p.id); return { p, d, i: info(d) }; });
  const kelasList = [...new Set(P.profiles.map((p) => p.kelas).filter(Boolean))];
  const n = rows.length;
  const cnt = (s) => rows.filter((r) => r.i.status === s).length;
  const avg = n ? (rows.reduce((a, r) => a + r.i.done, 0) / n).toFixed(1) : '0';

  const csv = () => {
    const head = ['Nama', 'Kelas', 'Misi siap', 'Percubaan leraian', 'Petunjuk leraian', 'Percubaan urutan', 'Petunjuk urutan', 'Refleksi M1', 'Refleksi M2', 'Refleksi M3', 'Refleksi M4', 'Jawapan Misi 4', 'Cabaran akhir'];
    const lines = [head, ...rows.map(({ p, d, i }) => [p.name, p.kelas, i.done, i.lt, i.lh, i.ut, i.uh, ...[1, 2, 3, 4].map((k) => (d.ans['rf' + k] ? RATE[d.ans['rf' + k]][1] : '')), d.ans.m4c, d.ans.final])];
    const blob = new Blob(['\uFEFF' + lines.map((r) => r.map(esc).join(',')).join('\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'kemajuan-misi-daisy.csv';
    document.body.appendChild(a); a.click(); a.remove();
  };

  return (
    <div>
      <div className="stats">
        {[['Murid', n], ['Siap', cnt('Siap')], ['Sedang bermain', cnt('Sedang bermain')], ['Belum mula', cnt('Belum mula')], ['Perlu bantuan', rows.filter((r) => r.i.help).length], ['Purata misi siap', avg]].map(([t, v]) => (
          <div key={t} className="stat"><b>{v}</b><span>{t}</span></div>
        ))}
      </div>
      <div className="row noprint">
        {kelasList.length > 0 && (
          <select className="tx sel" aria-label="Tapis kelas" value={kelas} onChange={(e) => setKelas(e.target.value)}>
            <option value="">Semua kelas</option>
            {kelasList.map((k) => <option key={k} value={k}>{k}</option>)}
          </select>
        )}
        <button className="btn g s" onClick={csv} disabled={!n}>⬇️ Muat turun CSV</button>
        <button className="btn g s" onClick={() => window.print()}>🖨️ Cetak</button>
      </div>
      {n === 0 ? <p className="pn">Belum ada murid pada peranti ini.</p> : (
        <div className="tblw">
          <table className="tbl">
            <thead><tr><th>Murid</th><th>Status</th><th>Kemajuan</th><th>Leraian<small>percubaan / petunjuk</small></th><th>Urutan<small>percubaan / petunjuk</small></th><th>Refleksi M1–M4</th><th className="noprint"></th></tr></thead>
            <tbody>
              {rows.map(({ p, d, i }) => (
                <Fragment key={p.id}>
                  <tr key={p.id}>
                    <td><b>{p.avatar} {p.name}</b><small>{p.kelas || '-'}</small></td>
                    <td><span className={'st-' + i.status.replace(/\s/g, '')}>{i.status}</span>{i.help && <small className="warn">⚠ Perlu bantuan: {i.help}</small>}</td>
                    <td><div className="bar"><i style={{ width: i.done * 25 + '%' }} /></div>{i.done}/4</td>
                    <td>{i.lt} / {i.lh}</td>
                    <td>{i.ut} / {i.uh}</td>
                    <td>{[1, 2, 3, 4].map((k) => <span key={k} title={d.ans['rf' + k] ? RATE[d.ans['rf' + k]][1] : 'Belum dinilai'}>{d.ans['rf' + k] ? RATE[d.ans['rf' + k]][0] : '▫️'} </span>)}</td>
                    <td className="noprint"><button className="btn g s" onClick={() => setOpen(open === p.id ? null : p.id)}>{open === p.id ? 'Tutup' : 'Butiran'}</button></td>
                  </tr>
                  {open === p.id && (
                    <tr key={p.id + 'd'}><td colSpan={7} className="det">
                      <b>Percubaan semak:</b> {Object.keys(ACT).map((k) => `${ACT[k]}: ${d.at[k] || 0}`).join(' · ')}<br />
                      <b>Petunjuk:</b> {Object.keys(ACT).map((k) => `${ACT[k]}: ${d.hn[k] || 0}`).join(' · ')}<br />
                      <b>Jawapan Misi 4:</b> {d.ans.m4c || '(belum ada)'}<br />
                      <b>Cabaran akhir:</b> {d.ans.final || '(belum ada)'}
                    </td></tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="mu">Data disimpan dalam pelayar pada peranti ini sahaja. Papan ini tidak memaparkan murid di komputer lain.</p>
    </div>
  );
}

// ===== Panduan Guru =====
const Sec = ({ t, children, open }) => <details className="pn gd" open={open}><summary>{t}</summary>{children}</details>;

function Guide() {
  return (
    <div>
      <Sec t="📘 Maklumat pengajaran" open>
        <ul>
          <li><b>Mata pelajaran:</b> Asas Sains Komputer, Tingkatan 1</li>
          <li><b>Topik:</b> 1.0 Konsep Asas Pemikiran Komputasional, 1.1 Asas Pemikiran Komputasional</li>
          <li><b>Standard Pembelajaran 1.1.2:</b> Menyelesaikan sesuatu tugasan menggunakan teknik leraian dan menentukan langkah secara tertib.</li>
          <li><b>Objektif:</b> murid dapat (1) memecahkan tugasan besar kepada tugasan kecil dan (2) menentukan langkah penyelesaian secara tertib berdasarkan kebergantungan.</li>
          <li><b>Tempoh:</b> kira-kira 15 hingga 20 minit.</li>
        </ul>
      </Sec>
      <Sec t="🧭 Cara menggunakan">
        <ul>
          <li>Setiap murid memasukkan nama, kelas dan avatar. Kemajuan disimpan untuk setiap murid pada peranti itu.</li>
          <li>Boleh dimainkan secara individu, berpasangan atau ditayangkan dengan projektor sambil berbincang.</li>
          <li>Untuk memulakan semula seorang murid, gunakan <b>Mula Semula</b> di halaman utama. Untuk membuang profil, gunakan <b>Padam</b> di halaman pilih murid.</li>
          <li>Data tersimpan dalam pelayar. Jika data pelayar dipadam atau murid bertukar komputer, kemajuan tidak dibawa bersama.</li>
        </ul>
      </Sec>
      <Sec t="🗺️ Ringkasan misi">
        <ul>
          <li><b>Misi 1 Pusat Kawalan (leraian):</b> membahagikan 9 kad kepada 3 bahagian dan mengetepikan 2 kad tidak berkaitan.</li>
          <li><b>Misi 2 Jambatan Data (langkah tertib):</b> menyusun 5 langkah yang bergantung antara satu sama lain.</li>
          <li><b>Misi 3 Menara Komunikasi (semak pelan):</b> mengesan tugasan yang tertinggal, kemudian membetulkan urutan.</li>
          <li><b>Misi 4 Portal Pulang (gabungan):</b> leraikan, susun langkah, kemudian terangkan dengan kata-kata sendiri.</li>
        </ul>
      </Sec>
      <Sec t="✅ Jawapan rujukan">
        <ul>
          <li><b>Misi 1:</b> Kuasa (periksa sumber tenaga, sambung kabel kuasa, uji bekalan kuasa). Komunikasi (periksa antena, sambung pemancar, uji penghantaran mesej). Portal (kumpul serpihan kod, pasang pada panel, uji portal). Diketepikan: mewarna dinding dan memilih lagu latar.</li>
          <li><b>Misi 2:</b> periksa kabel → sambung kabel → hidupkan kuasa → uji kestabilan → benarkan Daisy menyeberang.</li>
          <li><b>Misi 3:</b> tugasan tertinggal ialah menyambung antena kepada pemancar. Urutan: hidupkan kuasa → hidupkan pemancar → sambung antena → hantar mesej ujian → semak mesej diterima.</li>
          <li><b>Misi 4:</b> tenaga (cas teras, sambung ke portal), destinasi (pilih dunia sebenar, masukkan koordinat), ujian (uji portal, benarkan Daisy masuk). Urutan fleksibel: cas sebelum sambung, pilih sebelum koordinat, kedua-dua bahagian siap sebelum ujian, ujian sebelum Daisy masuk.</li>
          <li><b>Cabaran akhir (contoh):</b> bersihkan sudut → letak rak → susun buku → hias dan tampal peraturan.</li>
        </ul>
      </Sec>
      <Sec t="📝 Rubrik jawapan terbuka (Misi 4 dan cabaran akhir)">
        <div className="tblw"><table className="tbl">
          <thead><tr><th>Kriteria</th><th>Tahap 4</th><th>Tahap 3</th><th>Tahap 2</th><th>Tahap 1</th></tr></thead>
          <tbody>
            <tr><td>Tugasan besar</td><td>Jelas dan tepat</td><td>Jelas tetapi kurang tepat</td><td>Kabur</td><td>Tiada</td></tr>
            <tr><td>Tugasan kecil</td><td>3 atau lebih, relevan</td><td>2 relevan</td><td>1 relevan</td><td>Tidak relevan</td></tr>
            <tr><td>Urutan</td><td>Logik dengan sebab</td><td>Logik tanpa sebab</td><td>Sebahagian logik</td><td>Tidak logik</td></tr>
          </tbody>
        </table></div>
        <p className="mu">Jangan menilai berdasarkan perkataan tertentu sahaja. Terima urutan alternatif yang logik.</p>
      </Sec>
      <Sec t="⚠️ Salah faham lazim">
        <ul>
          <li><b>"Leraian sama dengan susun langkah."</b> Leraian memecahkan tugasan kepada bahagian. Urutan menentukan bila setiap bahagian dibuat.</li>
          <li><b>"Semua langkah boleh dibuat dalam apa-apa susunan."</b> Tunjukkan kebergantungan, contohnya jambatan diuji sebelum diseberangi.</li>
          <li><b>"Lebih banyak kad bermakna lebih baik."</b> Tugasan kecil mesti relevan, kad tidak berkaitan perlu diketepikan.</li>
          <li><b>"Satu tugasan tertinggal tidak mengapa."</b> Tanya apa berlaku jika antena tidak disambung.</li>
        </ul>
      </Sec>
      <Sec t="💬 Soalan perbincangan">
        <ul>
          <li><b>Sebelum:</b> Bagaimana anda menyiapkan projek yang besar dan rumit?</li>
          <li><b>Semasa:</b> Apakah bezanya memecahkan tugasan dengan menyusun langkah?</li>
          <li><b>Selepas:</b> Langkah mana boleh ditukar tempat? Mengapa langkah lain tidak boleh?</li>
          <li><b>Pemindahan:</b> Apakah tugasan besar dalam hidup anda yang boleh dileraikan?</li>
        </ul>
      </Sec>
      <Sec t="🎯 Pemulihan dan pengayaan">
        <ul>
          <li><b>Pemulihan:</b> murid yang memilih "Perlu ulang" atau banyak menggunakan petunjuk diminta mengulang misi, atau membuat tugasan harian (mengemas bilik) bersama guru.</li>
          <li><b>Pengayaan:</b> minta murid mereka bentuk misi sendiri dengan tugasan besar, tiga tugasan kecil dan urutannya, kemudian bertukar dengan rakan.</li>
        </ul>
      </Sec>
    </div>
  );
}

export default function Guru({ P }) {
  const [ok, setOk] = useState(unlocked);
  const [tab, setTab] = useState('board');
  if (!ok) return <Gate onOk={() => setOk(true)} />;
  return (
    <div>
      <h2>👩‍🏫 Zon Guru</h2>
      <div className="tabs2 noprint" role="tablist">
        <button role="tab" aria-selected={tab === 'board'} className={tab === 'board' ? 'on' : ''} onClick={() => setTab('board')}>📊 Papan Kemajuan</button>
        <button role="tab" aria-selected={tab === 'guide'} className={tab === 'guide' ? 'on' : ''} onClick={() => setTab('guide')}>📘 Panduan Guru</button>
        <button className="btn g s" onClick={() => { unlocked = false; setOk(false); }}>🔒 Kunci</button>
      </div>
      {tab === 'board' ? <Board P={P} /> : <Guide />}
    </div>
  );
}
