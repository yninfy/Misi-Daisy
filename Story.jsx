import { useState } from 'react';
import { Say } from './Common.jsx';
import { STORY } from './data.js';
import { go } from './router.js';

export default function Story() {
  const [i, setI] = useState(0);
  const last = i === STORY.length - 1;
  return (
    <div>
      <h2>📖 Pengenalan</h2>
      <div className="pn" style={{ minHeight: 210 }}>
        <Say m={STORY[i][0]} t={STORY[i][1]} />
      </div>
      <div className="row">
        <button className="btn" onClick={() => (last ? go('brief') : setI(i + 1))}>{last ? 'Taklimat ➜' : 'Seterusnya'}</button>
        <span>{i + 1} / {STORY.length}</span>
      </div>
    </div>
  );
}
