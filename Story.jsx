import { useState } from 'react';
import { Say } from './Common.jsx';
import { STORY } from './data.js';
import { go } from './router.js';

export default function Story({ name }) {
  const [i, setI] = useState(0);
  const [done, setDone] = useState(false);
  const [skip, setSkip] = useState(0);
  const last = i === STORY.length - 1;
  const raw = STORY[i][1];
  const text = last && name ? `${name}, ${raw[0].toLowerCase()}${raw.slice(1)}` : raw;

  // Jika teks masih ditaip, butang melangkau menaip. Jika sudah siap, ia ke dialog seterusnya.
  const next = () => {
    if (!done) { setSkip(skip + 1); return; }
    if (last) { go('brief'); return; }
    setDone(false);
    setI(i + 1);
  };

  return (
    <div>
      <h2>📖 Pengenalan</h2>
      <div className="pn" style={{ minHeight: 210 }}>
        <Say type skip={skip} onDone={() => setDone(true)} m={STORY[i][0]} t={text} />
      </div>
      <div className="row">
        <button className="btn" onClick={next}>{!done ? 'Langkau ⏭' : last ? 'Taklimat ➜' : 'Seterusnya'}</button>
        <span>{i + 1} / {STORY.length}</span>
      </div>
    </div>
  );
}
