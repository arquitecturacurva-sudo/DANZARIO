import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { selectedTestimonials } from '../../api/testimonials.ts';

const header = '"Nombre de la que escribe 🩷","2. ¿Qué es lo más bonito que te ha aportado este espacio?"\r\n';
test('conserva orden y citas multilínea con nombre y apellido', () => {
  const items = selectedTestimonials(header + 'Ana Pérez,"Hola, ""Luna""\nGracias"\nB,Texto\n,Sin nombre\nC,');
  assert.deepEqual(items.map(item => item.name), ['Ana Pérez', 'B']);
  assert.equal(items[0].quote, 'Hola, "Luna"\nGracias');
  assert.equal(items[0].initials, 'AP');
});
test('limita la selección a las filas 3 a 8 y comprueba las preguntas', () => {
  const rows = Array.from({length: 7}, (_, i) => 'A' + i + ',Texto').join('\n');
  assert.equal(selectedTestimonials(header + rows).length, 6);
  assert.equal(selectedTestimonials(header + '\n' + rows).length, 5);
  assert.deepEqual(selectedTestimonials(rows), []);
});

test('usa miniaturas de archivos de Drive y descarta enlaces ajenos', () => {
  const items = selectedTestimonials(header + 'Ana Pérez,Texto,https://drive.google.com/file/d/abc_1-2/view?usp=sharing\nB,Texto,https://example.com/foto\nC,Texto,');
  assert.equal(items[0].image, 'https://lh3.googleusercontent.com/d/abc_1-2=s192-c');
  assert.equal(items[1].image, undefined);
  assert.equal(items[2].image, undefined);
});
