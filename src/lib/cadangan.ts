// Cadangan data belajar: satu berkas JSON berisi salinan mentah entri `localStorage` milik situs ini.
// Situs GitHub Pages berbagi origin, jadi hanya kunci di bawah yang dibaca, ditimpa, atau dihapus.
export const APLIKASI = 'otw-menteri';
export const VERSI = 1;
export const BATAS_UKURAN = 5_000_000;
export type Data = Record<string, string>;
export interface Cadangan { aplikasi: string; versi: number; dibuat: string; data: Data }
export type Penyimpanan = Pick<Storage, 'length' | 'key' | 'getItem' | 'setItem' | 'removeItem'>;
export type Galat = 'ukuran' | 'bukanJson' | 'bukanCadangan' | 'versi' | 'isi';
export type Hasil = { ok: true; cadangan: Cadangan } | { ok: false; galat: Galat; kunci?: string };

type Cek = (x: unknown) => boolean;
const objek = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
const teks: Cek = (x) => typeof x === 'string';
const angka: Cek = (x) => typeof x === 'number' && Number.isFinite(x);
const larik = (c: Cek): Cek => (x) => Array.isArray(x) && x.every(c);
const peta = (c: Cek): Cek => (x) => objek(x) && Object.values(x).every(c);
const bentuk = (wajib: Record<string, Cek>, boleh: Record<string, Cek> = {}): Cek => (x) =>
  objek(x) && Object.entries(wajib).every(([k, c]) => c(x[k])) && Object.entries(boleh).every(([k, c]) => x[k] === undefined || c(x[k]));

const skor = peta(bentuk({ dapat: angka, maks: angka }));
const stabilo = bentuk({ id: angka, bagian: teks, kutipan: teks, sebelum: teks, sesudah: teks, warna: (x) => ['kuning', 'oranye', 'ungu'].includes(x as string) });
const json = (c: Cek) => (mentah: string) => { try { return c(JSON.parse(mentah)); } catch { return false; } };

// Pemeriksa nilai mentah per kunci. `tema` dan `pilih-tes` disimpan sebagai teks biasa, bukan JSON.
const TETAP: Record<string, (mentah: string) => boolean> = {
  'catatan-salah': json(peta(bentuk({ soal: teks, pilih: teks, benar: teks, alasan: teks }))),
  riwayat: json(larik(bentuk({ id: teks, judul: teks, waktu: angka, skor }, { rinci: skor }))),
  'tryout-luar': json(larik(bentuk({ waktu: angka, nilai: peta(angka) }))),
  dibaca: json(larik(teks)),
  'tampilan-baca': json(bentuk({ ukuran: angka, serif: (x) => typeof x === 'boolean', krem: (x) => typeof x === 'boolean' })),
  tema: (x) => x === 'light' || x === 'dark',
  'pilih-tes': (x) => ['Semua', 'TWK', 'TIU', 'TKP'].includes(x),
};
const AWALAN: [string, (mentah: string) => boolean][] = [
  ['sesi:', json(bentuk({ akhir: angka, jawab: peta(teks), ragu: larik(angka) }))],
  ['buku:', json(bentuk({}, { stabilo: larik(stabilo), tanda: larik(teks), dibaca: larik(teks), posisi: teks }))],
  ['tampilan-', json(teks)],
];
const pemeriksa = (kunci: string) => (Object.hasOwn(TETAP, kunci) ? TETAP[kunci] : AWALAN.find(([a]) => kunci.startsWith(a))?.[1]);

export function ambilData(s: Penyimpanan): Data {
  const data: Data = {};
  for (let i = 0; i < s.length; i++) {
    const k = s.key(i)!;
    if (pemeriksa(k)) data[k] = s.getItem(k)!;
  }
  return data;
}

/** Entri rusak tidak ikut diekspor, supaya berkasnya selalu bisa diimpor kembali. */
export const buatCadangan = (s: Penyimpanan, waktu = new Date()): Cadangan => ({
  aplikasi: APLIKASI, versi: VERSI, dibuat: waktu.toISOString(),
  data: Object.fromEntries(Object.entries(ambilData(s)).filter(([k, v]) => pemeriksa(k)!(v))),
});

export function periksa(mentah: string): Hasil {
  if (mentah.length > BATAS_UKURAN) return { ok: false, galat: 'ukuran' };
  let x: unknown;
  try { x = JSON.parse(mentah); } catch { return { ok: false, galat: 'bukanJson' }; }
  if (!objek(x) || x.aplikasi !== APLIKASI || !objek(x.data) || !teks(x.dibuat)) return { ok: false, galat: 'bukanCadangan' };
  if (x.versi !== VERSI) return { ok: false, galat: 'versi' };
  for (const [k, v] of Object.entries(x.data)) if (typeof v !== 'string' || !pemeriksa(k)?.(v)) return { ok: false, galat: 'isi', kunci: k };
  return { ok: true, cadangan: x as unknown as Cadangan };
}

/** Mengganti seluruh data situs dengan isi cadangan. Bila gagal (mis. penuh), data lama dikembalikan dan galat dilempar. */
export function pulihkan(s: Penyimpanan, data: Data) {
  const lama = ambilData(s);
  const tulis = (isi: Data) => {
    for (const k of Object.keys(ambilData(s))) s.removeItem(k);
    for (const [k, v] of Object.entries(isi)) s.setItem(k, v);
  };
  try { tulis(data); } catch (e) { tulis(lama); throw e; }
}
