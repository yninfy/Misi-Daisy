import daisyImg from './daisy.png';

// Gambar Daisy (satu gambar) digunakan untuk semua ekspresi.
// Ekspresi ditunjukkan melalui kecondongan dan saiz supaya permainan tetap hidup.
export const daisySrc = () => daisyImg;

const POSE = {
  happy: 'none',
  cheer: 'translateY(-6px) scale(1.06) rotate(2deg)',
  worry: 'rotate(-4deg) scale(.97)',
  think: 'rotate(5deg)',
};

// Props: m = 'happy' | 'worry' | 'think' | 'cheer', s = lebar (piksel)
export default function Daisy({ m = 'happy', s = 120 }) {
  return (
    <span style={{ display: 'inline-block', flex: 'none', transform: POSE[m] || 'none', transition: 'transform .3s' }}>
      <img className="daisy" src={daisyImg} width={s} height={Math.round(s * 1.21)} alt={`Daisy (${m})`} draggable="false" style={{ display: 'block' }} />
    </span>
  );
}
