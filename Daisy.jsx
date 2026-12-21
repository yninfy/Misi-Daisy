import happy from './daisy-happy.png';
import worry from './daisy-worry.png';
import think from './daisy-think.png';
import cheer from './daisy-cheer.png';
import surprise from './daisy-surprise.png';
import proud from './daisy-proud.png';
import sad from './daisy-sad.png';
import determined from './daisy-determined.png';

// Reaksi Daisy: happy, worry, think, cheer, surprise, proud, sad, determined
const IMG = { happy, worry, think, cheer, surprise, proud, sad, determined };
export const AR = 1.013; // nisbah tinggi / lebar gambar

// Muat awal semua gambar supaya muka bertukar tanpa kelipan.
if (typeof Image !== 'undefined') Object.values(IMG).forEach((u) => { new Image().src = u; });

export const daisySrc = (m) => IMG[m] || IMG.happy;

// Props: m = nama reaksi, s = lebar (piksel)
export default function Daisy({ m = 'happy', s = 120 }) {
  return (
    <img className="daisy" src={daisySrc(m)} width={s} height={Math.round(s * AR)} alt={`Daisy (${m})`} draggable="false" style={{ flex: 'none', display: 'block' }} />
  );
}
