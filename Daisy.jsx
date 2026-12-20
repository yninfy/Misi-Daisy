export default function Daisy({ m = 'happy', s = 120 }) {
  const worry = m === 'worry';
  return (
    <svg className="daisy" viewBox="0 0 120 135" width={s} height={s * 1.1} role="img" aria-label={`Daisy (${m})`} style={{ flex: 'none' }}>
      <path d="M18 64C10 28 36 6 60 6s50 22 42 58z" fill="#6b3fd4" />
      <path d="M22 135c2-24 18-30 38-30s36 6 38 30z" fill="#35e0f0" />
      <ellipse cx="60" cy="68" rx="33" ry="37" fill="#ffd9b8" />
      <path d="M26 58C36 28 84 28 94 58 80 44 40 44 26 58z" fill="#6b3fd4" />
      <g transform="translate(94 22)">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <ellipse key={a} cx="0" cy="-9" rx="5" ry="8" fill="#fff" transform={`rotate(${a})`} />
        ))}
        <circle r="5" fill="#ffd23f" />
      </g>
      <circle cx="47" cy="70" r={worry ? 6 : 5} fill="#1b1546" />
      <circle cx="73" cy="70" r={worry ? 6 : 5} fill="#1b1546" />
      {worry && <path d="M40 60l12-4M80 60l-12-4" stroke="#1b1546" strokeWidth="3" fill="none" />}
      {worry && <path d="M48 94Q60 84 72 94" stroke="#1b1546" strokeWidth="3" fill="none" />}
      {m === 'happy' && <path d="M47 86Q60 100 73 86" stroke="#1b1546" strokeWidth="3" fill="none" />}
      {m === 'cheer' && <path d="M46 85Q60 108 74 85z" fill="#c2455a" />}
      {m === 'think' && <circle cx="60" cy="92" r="4" fill="#c2455a" />}
    </svg>
  );
}
