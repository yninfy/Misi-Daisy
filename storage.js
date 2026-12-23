import { useCallback, useRef, useState } from 'react';

// Setiap murid ada profil dan kemajuan sendiri dalam localStorage (sandaran: memori).
const REG = 'misi-daisy-v2';
const PK = (id) => `misi-daisy-v2-p-${id}`;
const mem = {};

const read = (k, d) => {
  try {
    const s = localStorage.getItem(k);
    if (s) return JSON.parse(s);
  } catch (e) {
    /* localStorage tidak tersedia */
  }
  return mem[k] !== undefined ? mem[k] : d;
};
const write = (k, v) => {
  mem[k] = v;
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch (e) {
    /* guna memori sahaja */
  }
};
const del = (k) => {
  delete mem[k];
  try {
    localStorage.removeItem(k);
  } catch (e) {
    /* abaikan */
  }
};

export const AVATARS = ['🦊', '🐼', '🐯', '🦄', '🐸', '🐙', '🚀', '⚽'];
export const fresh = () => ({ done: [], at: {}, hn: {}, ans: {}, acc: {}, started: false });
const loadG = (id) => (id ? { ...fresh(), ...read(PK(id), {}) } : fresh());
const copy = (p) => ({ ...p, done: [...p.done], at: { ...p.at }, hn: { ...p.hn }, ans: { ...p.ans }, acc: { ...(p.acc || {}) } });

export function useProgress() {
  const [reg, setReg] = useState(() => read(REG, { profiles: [], cur: null }));
  const idRef = useRef(reg.cur);
  const [g, setG] = useState(() => loadG(reg.cur));

  const saveReg = (r) => { write(REG, r); setReg(r); };
  const up = useCallback((f) => setG((p) => {
    const n = f(copy(p));
    if (idRef.current) write(PK(idRef.current), n);
    return n;
  }), []);

  const reset = () => {
    const n = fresh();
    if (idRef.current) write(PK(idRef.current), n);
    setG(n);
  };
  const addProfile = ({ name, kelas, avatar }) => {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    const f = { ...fresh(), started: true };
    write(PK(id), f);
    saveReg({ profiles: [...reg.profiles, { id, name, kelas, avatar }], cur: id });
    idRef.current = id;
    setG(f);
  };
  const switchProfile = (id) => { saveReg({ ...reg, cur: id }); idRef.current = id; setG(loadG(id)); };
  const logout = () => { saveReg({ ...reg, cur: null }); idRef.current = null; setG(fresh()); };
  const removeProfile = (id) => {
    del(PK(id));
    const was = reg.cur === id;
    saveReg({ profiles: reg.profiles.filter((p) => p.id !== id), cur: was ? null : reg.cur });
    if (was) { idRef.current = null; setG(fresh()); }
  };

  const profile = reg.profiles.find((p) => p.id === reg.cur) || null;
  return { g, up, reset, profile, profiles: reg.profiles, addProfile, switchProfile, logout, removeProfile, progressOf: loadG };
}

export const inc = (up, f, k) =>
  up((s) => {
    s[f][k] = (s[f][k] || 0) + 1;
    return s;
  });

// Ketepatan percubaan pertama: jumlah subtugasan dikelaskan betul / hubungan urutan dipenuhi.
export const accOf = (d, ...k) =>
  k.reduce((a, x) => { const v = (d.acc || {})[x]; return v ? { c: a.c + v.c, t: a.t + v.t } : a; }, { c: 0, t: 0 });

// Mod Kelas (guru): buka semua misi dan tidak perlu pilih murid. Disimpan pada peranti.
const KM = 'misi-daisy-kelas';
export function useKelas() {
  const [on, setOn] = useState(() => read(KM, false));
  const set = (v) => { write(KM, v); setOn(v); };
  return [on, set];
}
