// Jangkar stabilo berbasis kutipan, supaya tetap ketemu walau isi materi berubah sedikit.
export interface Jangkar { kutipan: string; sebelum: string; sesudah: string }

export const buatJangkar = (teks: string, awal: number, akhir: number): Jangkar => ({
  kutipan: teks.slice(awal, akhir), sebelum: teks.slice(Math.max(0, awal - 32), awal), sesudah: teks.slice(akhir, akhir + 32),
});

const samaUjung = (a: string, b: string, dariAkhir: boolean) => {
  let n = 0;
  while (n < a.length && n < b.length && (dariAkhir ? a[a.length - 1 - n] === b[b.length - 1 - n] : a[n] === b[n])) n++;
  return n;
};

/** Posisi kutipan di teks; bila muncul berkali-kali dipilih yang konteksnya paling cocok. -1 bila hilang. */
export function cariPosisi(teks: string, j: Jangkar): number {
  let terbaik = -1, skor = -1;
  if (!j.kutipan) return -1;
  for (let i = teks.indexOf(j.kutipan); i !== -1; i = teks.indexOf(j.kutipan, i + 1)) {
    const s = samaUjung(teks.slice(0, i), j.sebelum, true) + samaUjung(teks.slice(i + j.kutipan.length), j.sesudah, false);
    if (s > skor) { skor = s; terbaik = i; }
  }
  return terbaik;
}
