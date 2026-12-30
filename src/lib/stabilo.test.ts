import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buatJangkar, cariPosisi } from './stabilo.ts';

const teks = 'Sidang pertama membahas dasar negara. Sidang kedua membahas UUD.';
test('kutipan berulang dibedakan oleh konteks', () => {
  const awal = teks.lastIndexOf('membahas');
  assert.equal(cariPosisi(teks, buatJangkar(teks, awal, awal + 8)), awal);
});
test('tetap ketemu setelah teks di depannya bertambah', () => {
  const j = buatJangkar(teks, 24, 36);
  const baru = 'Tambahan. ' + teks;
  assert.equal(baru.slice(cariPosisi(baru, j)).startsWith(j.kutipan), true);
});
test('kutipan yang hilang menghasilkan -1', () => {
  assert.equal(cariPosisi('teks lain sama sekali', buatJangkar(teks, 0, 6)), -1);
});
