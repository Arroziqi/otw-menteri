import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pecahRumus } from './rumus.ts';

const rata = (t: string) => pecahRumus(t).map((p) => (p.pangkat ? `<${p.teks}>` : p.teks)).join('');
test('pangkat dan akar', () => {
  assert.equal(rata('x^2 - 5x = akar((-5)^2)'), 'x<2> - 5x = √((-5)<2>)');
  assert.equal(rata('a × r^(n - 1), (-2)^4'), 'a × r<n - 1>, (-2)<4>');
  assert.equal(rata('teks biasa 1 3/4'), 'teks biasa 1 3/4');
});
