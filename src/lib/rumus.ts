/** Pangkat: angka, satu huruf, atau isi kurung setelah `^`. */
const PANGKAT = /\^(\([^()]*\)|-?\d+|[a-z])/g;

/** Pecah teks soal menjadi potongan biasa dan pangkat; `akar(` menjadi `√(`. */
export function pecahRumus(teks: string): { teks: string; pangkat: boolean }[] {
  return teks.replace(/\bakar\(/g, '√(').split(PANGKAT)
    .map((t, i) => ({ teks: i % 2 ? t.replace(/^\((.*)\)$/, '$1') : t, pangkat: i % 2 === 1 }))
    .filter((p) => p.teks);
}
