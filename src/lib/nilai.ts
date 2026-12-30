import { HURUF, type Huruf, type Soal } from './types.ts';
export const poin = (s: Soal, pilih?: Huruf) => (s.tes === 'TKP' ? (pilih ? s.nilai![pilih] : 0) : pilih === s.kunci ? 5 : 0);
export const terbaik = (s: Soal): Huruf => (s.tes === 'TKP' ? HURUF.find((h) => s.nilai![h] === 5)! : s.kunci!);
export const rekap = (soal: Soal[], jawab: Record<number, Huruf>) =>
  soal.reduce<Record<string, { dapat: number; maks: number }>>((acc, s, i) => {
    const r = (acc[s.tes] ??= { dapat: 0, maks: 0 });
    r.dapat += poin(s, jawab[i]);
    r.maks += 5;
    return acc;
  }, {});
export const perKompetensi = (soal: Soal[], jawab: Record<number, Huruf>) =>
  soal.reduce<Record<string, { dapat: number; maks: number }>>((acc, s, i) => {
    const r = (acc[`${s.tes} · ${s.kompetensi}`] ??= { dapat: 0, maks: 0 });
    r.dapat += poin(s, jawab[i]);
    r.maks += 5;
    return acc;
  }, {});
/** Skor per modul untuk analisis, kunci `TES|modul`. */
export const perModul = (soal: Soal[], jawab: Record<number, Huruf>) =>
  soal.reduce<Record<string, { dapat: number; maks: number }>>((acc, s, i) => {
    const r = (acc[`${s.tes}|${s.modul}`] ??= { dapat: 0, maks: 0 });
    r.dapat += poin(s, jawab[i]);
    r.maks += 5;
    return acc;
  }, {});
