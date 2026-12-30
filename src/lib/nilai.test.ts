import { test } from 'node:test';
import assert from 'node:assert/strict';
import { perKompetensi, poin, rekap, terbaik } from './nilai.ts';

const opsi = { A: 'a', B: 'b', C: 'c', D: 'd', E: 'e' };
const twk = { id: '1', tes: 'TWK' as const, kompetensi: '', soal: '', opsi, alasan: opsi, sumber: '', kunci: 'B' as const };
const tkp = { ...twk, tes: 'TKP' as const, kunci: undefined, nilai: { A: 1, B: 2, C: 5, D: 3, E: 4 } };

test('TWK: benar 5, salah atau kosong 0', () => {
  assert.equal(poin(twk, 'B'), 5);
  assert.equal(poin(twk, 'A'), 0);
  assert.equal(poin(twk), 0);
});
test('TKP: nilai opsi, kosong 0, terbaik bernilai 5', () => {
  assert.equal(poin(tkp, 'E'), 4);
  assert.equal(poin(tkp), 0);
  assert.equal(terbaik(tkp), 'C');
});
test('rekap per tes', () => {
  assert.deepEqual(rekap([twk, tkp], { 0: 'B', 1: 'A' }), { TWK: { dapat: 5, maks: 5 }, TKP: { dapat: 1, maks: 5 } });
});
test('rekap per kompetensi', () => {
  assert.deepEqual(perKompetensi([{ ...twk, kompetensi: 'integritas' }], { 0: 'B' }), { 'TWK · integritas': { dapat: 5, maks: 5 } });
});
