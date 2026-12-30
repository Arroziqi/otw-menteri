import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cocok } from './cari.ts';

test('pencarian mengabaikan huruf besar dan urutan kata', () => {
  assert.ok(cocok('Modul 03 Pembukaan UUD 1945', 'uud pembukaan'));
  assert.ok(cocok('apa saja', ''));
  assert.ok(!cocok('Lembaga Negara', 'lembaga daerah'));
});
