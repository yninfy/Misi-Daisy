import { useEffect, useRef, useState } from 'react';
import Bins from './Bins.jsx';
import Order from './Order.jsx';
import Daisy from './Daisy.jsx';
import { Hint, Popup, Say, Scene } from './Common.jsx';
import { inc } from './storage.js';
import { go } from './router.js';
import { M1I, M2, M2_INIT, M3, M3_INIT, M3_OPT, M4, M4A_ORDER, M4_INIT, NM, RW } from './data.js';

export default function Mission({ n, g, up }) {
  const [ph, setPh] = useState(0);
  const [mood, setMood] = useState(null);
  const tries = useRef({});
  useEffect(() => setMood(null), [ph]);
  const [pop, setPop] = useState(null);
  const win = (t, then) => setPop({ id: Date.now(), m: 'cheer', t, ok: true, then });
  const bad = (k, h) => {
    const c = (tries.current[k] = (tries.current[k] || 0) + 1);
    setMood(c >= 2 ? 'determined' : 'think');
    let p;
    if (c >= 3) p = h ? { m: 'think', t: `Mari fikir bersama. ${h}` } : { m: 'determined', t: 'Jom cuba lagi, kita boleh buat!' };
    else if (c === 2) p = { m: 'determined', t: 'Hampir! Baca penjelasan merah, kita boleh buat!' };
    else p = { m: 'think', t: 'Hmm, belum tepat. Baca penjelasan dan cuba lagi.' };
    setPop({ id: Date.now(), ok: false, ...p });
  };
  const think = () => setMood('think');
  const [fb, setFb] = useState(null);
  const [txt, setTxt] = useState(g.ans.m4c || '');
  const [nm, ic, sk] = NM[n - 1];

  const fin = () => {
    up((s) => {
      if (!s.done.includes(n)) s.done.push(n);
      return s;
    });
    win(n === 4 ? 'Hebat! Portal sudah sedia!' : 'Hebat! Misi selesai!', () => setPh(99));
  };

  if (ph === 99) {
    const r = RW[n - 1];
    return (
      <div className="pn rw">
        <div className="ic">{r[0]}</div>
        {n < 4 ? <div className="shard">◆</div> : <div className="portal"><div className="pd"><Daisy m="cheer" s={120} /></div></div>}
        {n < 4 && <Daisy m="cheer" s={150} />}
        <h2>{r[1]}</h2>
        <p>{r[2]}</p>
        <button className="btn y" onClick={() => go('r' + n)}>📓 Lihat Log Misi</button>
      </div>
    );
  }

  let say;
  let body;
  if (n === 1) {
    say = ['worry', 'Pusat kawalan terlalu besar untuk dibaiki sekali gus! Kita belum membaiki apa-apa lagi. Tugas kamu ialah mengelaskan pelan pembaikan kepada tiga bahagian. Pelan portal akan kita laksanakan dalam Misi 4. Hati-hati, ada kad yang tidak berkaitan.'];
    body = (
      <>
        <p className="hint">Kamu sedang <b>mengelaskan pelan pembaikan</b>, bukan melaksanakannya.</p>
        <Bins k="m1" onBad={bad} onUse={think} bins={['⚡ Bekalan kuasa', '📶 Sistem komunikasi', '🌀 Sistem portal', '🗑️ Tidak diperlukan']} items={M1I} onOk={fin} up={up}
          hint="Fikirkan tujuan setiap kad. Adakah kad ini membantu membekalkan tenaga, menghantar mesej atau membuka portal?" />
      </>
    );
  } else if (n === 2) {
    say = ['think', 'Jambatan ini hanya boleh dibina jika setiap langkah dibuat pada masa yang tepat. Kabel mesti dibaiki sebelum kuasa dihidupkan, dan jambatan mesti diuji sebelum saya menyeberang.'];
    body = <Order k="m2" onBad={bad} onUse={think} steps={M2} init={M2_INIT} onOk={fin} up={up} hint="Fikir apa yang mesti siap sebelum setiap langkah. Langkah pertama ialah memeriksa kabel dan langkah terakhir ialah menyeberang." />;
  } else if (n === 3) {
    say = ['think', 'Saya jumpa pelan menara ini, tetapi nampaknya ada satu tugasan tertinggal dan satu kesilapan urutan. Kita semak dalam dua bahagian.'];
    body =
      ph === 0 ? (
        <div>
          <h3>Bahagian 1: Tugasan manakah yang tertinggal?</h3>
          <p>Pelan asal: kuasa → hantar mesej → hidupkan pemancar → semak penerimaan.</p>
          {M3_OPT.map((o) => (
            <button key={o[0]} className="opt" onClick={() => {
              up((s) => { if (!s.acc.m3a) s.acc.m3a = { c: o[2] ? 1 : 0, t: 1 }; return s; });
              if (!o[2]) { inc(up, 'at', 'm3a'); bad('m3a', 'Perhatikan: mesej dihantar melalui pemancar dan satu alat lagi yang perlu disambung kepadanya.'); } else setMood('happy');
              setFb({ t: o[1], ok: !!o[2] });
              if (o[2]) win('Betul! Tugasan yang tertinggal ialah menyambungkan antena.', () => { setFb(null); setPh(1); });
            }}>{o[0]}</button>
          ))}
          {fb && <p className={'fb ' + (fb.ok ? 'ok' : 'no')}>{fb.t}</p>}
          <Hint k="m3a" onUse={think} text="Perhatikan: mesej dihantar melalui pemancar dan satu alat lagi yang perlu disambung kepadanya." up={up} />
        </div>
      ) : (
        <div>
          <h3>Bahagian 2: Betulkan urutan pelan</h3>
          <Order k="m3b" onBad={bad} onUse={think} steps={M3} init={M3_INIT} onOk={fin} up={up} hint="Sambung komponen dahulu, kemudian hidupkan kuasa, kemudian pemancar. Mesej dihantar selepas semua siap, dan penerimaan disemak paling akhir." />
        </div>
      );
  } else {
    say = ['determined', 'Semua serpihan kod sudah ada, tetapi portal belum stabil. Bina pelan pulang: leraikan, susun, kemudian terangkan dengan kata-kata kamu!'];
    if (ph === 0)
      body = (
        <div>
          <h3>Bahagian 1: Leraikan “Menyediakan portal untuk perjalanan pulang”</h3>
          <Bins k="m4a" onBad={bad} onUse={think} bins={['🔋 Menyediakan tenaga portal', '🧭 Menetapkan destinasi', '🧪 Menguji dan menggunakan portal']}
            items={M4A_ORDER.map((i) => ({ id: M4[i].id, t: M4[i].t, b: M4[i].b }))} onOk={() => win('Bahagian 1 siap! Tugasan sudah dileraikan.', () => setPh(1))} up={up}
            hint="Setiap bahagian ada dua kad. Tenaga: cas dan sambung. Destinasi: pilih dan masukkan koordinat. Ujian: uji dan benarkan masuk." />
        </div>
      );
    else if (ph === 1)
      body = (
        <div>
          <h3>Bahagian 2: Susun langkah akhir</h3>
          <p>Portal mesti diuji sebelum Daisy masuk. Langkah yang bebas boleh disusun dalam mana-mana urutan.</p>
          <Order k="m4b" onBad={bad} onUse={think} steps={M4} init={M4_INIT} onOk={() => win('Bahagian 2 siap! Langkah sudah tertib.', () => setPh(2))} up={up} hint="Tenaga dan destinasi boleh disiapkan dahulu mengikut apa-apa urutan. Ujian hanya selepas kedua-duanya siap." />
        </div>
      );
    else
      body = (
        <div>
          <h3>Bahagian 3: Terangkan pelan kamu</h3>
          <p>Nyatakan tugasan besar yang kamu selesaikan dan dua tugasan kecil yang membantu menyelesaikannya.</p>
          <textarea aria-label="Jawapan kamu" value={txt} placeholder="Tulis jawapan kamu di sini…"
            onChange={(e) => { const v = e.target.value; setTxt(v); up((s) => { s.ans.m4c = v; return s; }); }} />
          <p className="mu">Jawapan ini disimpan untuk guru dan tidak dinilai secara automatik.</p>
          <button className="btn y" disabled={txt.trim().length < 15} onClick={fin}>🚀 Buka Portal</button>
        </div>
      );
  }

  return (
    <div>
      <span className="tag">Misi {n}</span>
      <span className="tag">{sk}</span>
      <h2>{nm}</h2>
      <Scene ic={ic} ok={g.done.includes(n)} />
      <Say type m={mood || say[0]} t={say[1]} />
      <div className="pn">{body}</div>
      {pop && <Popup key={pop.id} {...pop} onClose={() => { const f = pop.then; setPop(null); if (f) f(); }} />}
    </div>
  );
}
