import type { Riwayat, TryoutLuar } from './catatan.ts';

type Tes = 'TWK' | 'TIU' | 'TKP';
export type Skor = Partial<Record<Tes, { dapat: number; maks: number }>>;
/** Satu pengerjaan di garis waktu. `tryout` = mencakup ketiga tes. */
export interface Titik { waktu: number; judul: string; skor: Skor; tryout: boolean; luar: boolean }

export const persen = (s: { dapat: number; maks: number }) => Math.round((100 * s.dapat) / s.maks);

export function susun(riwayat: Riwayat[], luar: TryoutLuar[], maks: Record<Tes, number>): Titik[] {
  return [
    ...riwayat.map((r) => ({ waktu: r.waktu, judul: r.judul, skor: r.skor as Skor, tryout: Object.keys(r.skor).length >= 3, luar: false })),
    ...luar.map((t) => ({
      waktu: t.waktu, judul: 'Tryout luar situs', tryout: true, luar: true,
      skor: Object.fromEntries(Object.entries(t.nilai).map(([k, v]) => [k, { dapat: v, maks: maks[k as Tes] }])) as Skor,
    })),
  ].sort((a, b) => a.waktu - b.waktu);
}

/** Catatan lama tanpa `rinci`: paket satu modul masih bisa dibaca dari awalan id-nya. */
function rinciDari(r: Riwayat): Record<string, { dapat: number; maks: number }> {
  if (r.rinci) return r.rinci;
  const modul = /^(\d\d)-/.exec(r.id)?.[1];
  const tes = Object.keys(r.skor);
  return modul && modul !== '00' && tes.length === 1 ? { [`${tes[0]}|${modul}`]: r.skor[tes[0]] } : {};
}

export interface NilaiModul { modul: string; kini: number; lalu?: number }
/** Nilai terakhir dan sebelumnya tiap modul satu tes, terlemah dulu. */
export function perMateri(riwayat: Riwayat[], tes: Tes): NilaiModul[] {
  const per = new Map<string, number[]>();
  for (const r of [...riwayat].sort((a, b) => a.waktu - b.waktu)) {
    for (const [kunci, s] of Object.entries(rinciDari(r))) {
      const [t, modul] = kunci.split('|');
      if (t === tes) per.set(modul, [...(per.get(modul) ?? []), persen(s)]);
    }
  }
  return [...per].map(([modul, x]) => ({ modul, kini: x.at(-1)!, lalu: x.at(-2) })).sort((a, b) => a.kini - b.kini);
}
