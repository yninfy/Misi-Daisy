import { useCallback, useState } from 'react';

const KEY = 'misi-daisy-v1';
const mem = {};

export const fresh = () => ({ done: [], at: {}, hn: {}, ans: {}, started: false });

const load = () => {
  try {
    const s = localStorage.getItem(KEY);
    if (s) return { ...fresh(), ...JSON.parse(s) };
  } catch (e) {
    /* localStorage tidak tersedia */
  }
  return mem.s || fresh();
};

const store = (s) => {
  mem.s = s;
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch (e) {
    /* guna memori sahaja */
  }
};

export function useProgress() {
  const [g, setG] = useState(load);
  const up = useCallback(
    (f) =>
      setG((p) => {
        const n = f({ ...p, done: [...p.done], at: { ...p.at }, hn: { ...p.hn }, ans: { ...p.ans } });
        store(n);
        return n;
      }),
    []
  );
  const reset = () => {
    const n = fresh();
    store(n);
    setG(n);
  };
  return [g, up, reset];
}

export const inc = (up, f, k) =>
  up((s) => {
    s[f][k] = (s[f][k] || 0) + 1;
    return s;
  });
