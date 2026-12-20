import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { selectedReels } from '../../api/reels.ts';
const header = 'Orden,Categoría,Título,Reel de Instagram,Portada de Drive\n';
test('ordena los reels, limpia enlaces y admite portadas de Drive', () => {
  const reels = selectedReels(header + '02,B,Dos,https://instagram.com/reel/abc/?utm_source=test\n01,A,"Uno, dos",https://www.instagram.com/reel/xyz/,https://drive.google.com/file/d/foto/view');
  assert.deepEqual(reels.map(r => r.title), ['Uno, dos', 'Dos']);
  assert.equal(reels[0].image, 'https://lh3.googleusercontent.com/d/foto=s720');
  assert.equal(reels[1].href, 'https://www.instagram.com/reel/abc/');
});
test('excluye dominios ajenos, filas incompletas y órdenes repetidos', () => {
  const row = '1,A,Uno,https://instagram.com/reel/abc/\n';
  assert.equal(selectedReels(header + row + row + '2,B,Dos,https://instagram.com.invalid/reel/xyz/').length, 1);
  assert.deepEqual(selectedReels(header + '1,A,Uno,'), []);
});
