import { test } from 'node:test';
import assert from 'node:assert/strict';
import { perMateri, susun } from './analisis.ts';

const maks = { TWK: 150, TIU: 175, TKP: 225 };
test('garis waktu menggabungkan latihan dan tryout luar, urut waktu', () => {
  const t = susun([{ id: '01-x', judul: 'a', waktu: 2, skor: { TWK: { dapat: 50, maks: 100 } } }], [{ waktu: 1, nilai: { TWK: 100, TIU: 120, TKP: 180 } }], maks);
  assert.deepEqual(t.map((x) => [x.waktu, x.tryout]), [[1, true], [2, false]]);
  assert.deepEqual(t[0].skor.TIU, { dapat: 120, maks: 175 });
});
test('per materi: catatan lama dibaca dari id, baru dari rinci, terlemah dulu', () => {
  const r = perMateri([
    { id: '01-x', judul: 'a', waktu: 1, skor: { TWK: { dapat: 80, maks: 100 } } },
    { id: '00-diagnostik', judul: 'lama tanpa rinci', waktu: 2, skor: { TWK: { dapat: 0, maks: 100 } } },
    { id: '00-diagnostik', judul: 'b', waktu: 3, skor: {}, rinci: { 'TWK|01': { dapat: 5, maks: 10 }, 'TWK|02': { dapat: 9, maks: 10 }, 'TIU|11': { dapat: 1, maks: 10 } } },
  ], 'TWK');
  assert.deepEqual(r, [{ modul: '01', kini: 50, lalu: 80 }, { modul: '02', kini: 90, lalu: undefined }]);
});
