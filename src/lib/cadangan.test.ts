import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ambilData, buatCadangan, periksa, pulihkan, type Penyimpanan } from './cadangan.ts';

function tiruan(awal: Record<string, string> = {}, muat = Infinity): Penyimpanan {
  const m = new Map(Object.entries(awal));
  return {
    get length() { return m.size; },
    key: (i) => [...m.keys()][i],
    getItem: (k) => m.get(k) ?? null,
    removeItem: (k) => { m.delete(k); },
    setItem: (k, v) => { if (!m.has(k) && m.size >= muat) throw new Error('penuh'); m.set(k, v); },
  };
}
const data = {
  'catatan-salah': '{"a":{"soal":"s","pilih":"p","benar":"b","alasan":"a"}}',
  riwayat: '[{"id":"01-x","judul":"lama","waktu":1,"skor":{"TWK":{"dapat":5,"maks":10}}}]',
  'tryout-luar': '[{"waktu":1,"nilai":{"TWK":100}}]',
  'buku:01': '{"stabilo":[{"id":1,"bagian":"b","warna":"ungu","kutipan":"k","sebelum":"","sesudah":""}],"tanda":[],"dibaca":[]}',
  'sesi:01-x': '{"akhir":1,"jawab":{"0":"A"},"ragu":[]}',
  'tampilan-materi': '"rak"', tema: 'dark', 'pilih-tes': 'TIU',
};

test('ekspor lalu impor mengembalikan data yang sama, kunci asing tidak disentuh', () => {
  const file = JSON.stringify(buatCadangan(tiruan({ ...data, 'milik-situs-lain': 'x' })));
  const h = periksa(file);
  assert.ok(h.ok);
  assert.deepEqual(h.cadangan.data, data);
  const tujuan = tiruan({ riwayat: '[]', 'sesi:lama': '{}', 'milik-situs-lain': 'y' });
  pulihkan(tujuan, h.cadangan.data);
  assert.deepEqual(ambilData(tujuan), data);
  assert.equal(tujuan.getItem('milik-situs-lain'), 'y');
});
test('entri rusak tidak diekspor', () => {
  assert.deepEqual(buatCadangan(tiruan({ riwayat: '{rusak', tema: 'light' })).data, { tema: 'light' });
});
test('impor menolak berkas yang salah', () => {
  const bungkus = (isi: object, lain = {}) => JSON.stringify({ aplikasi: 'otw-menteri', versi: 1, dibuat: 'x', data: isi, ...lain });
  const galat = (t: string) => { const h = periksa(t); return h.ok ? 'ok' : h.galat; };
  assert.equal(galat('bukan json'), 'bukanJson');
  assert.equal(galat('[]'), 'bukanCadangan');
  assert.equal(galat(bungkus({}, { versi: 2 })), 'versi');
  assert.equal(galat(bungkus({ riwayat: '{}' })), 'isi');
  assert.equal(galat(bungkus({ asing: '1' })), 'isi');
  assert.equal(galat(bungkus({ constructor: '1' })), 'isi');
  assert.equal(galat('x'.repeat(5_000_001)), 'ukuran');
});
test('penyimpanan penuh: data lama dikembalikan', () => {
  const s = tiruan({ tema: 'light' }, 2);
  assert.throws(() => pulihkan(s, data));
  assert.deepEqual(ambilData(s), { tema: 'light' });
});
