import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';

// Bagian dalam yang hanya dipakai satu komponen; tampil lewat story induknya.
const DALAM = ['MenaraScene.tsx', 'ModelScene.tsx', 'Model.tsx', 'webgl.tsx'];

test('setiap komponen reusable punya story di sebelahnya', () => {
  const akar = new URL('../components/', import.meta.url);
  const kurang = (readdirSync(akar, { recursive: true }) as string[])
    .filter((f) => f.endsWith('.tsx') && !f.endsWith('.stories.tsx') && !DALAM.includes(f.split('/').pop()!))
    .filter((f) => !existsSync(new URL(f.replace(/\.tsx$/, '.stories.tsx'), akar)));
  assert.deepEqual(kurang, []);
});
