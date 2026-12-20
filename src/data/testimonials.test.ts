import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { selectedTestimonials } from '../../api/testimonials.ts';

const header = '"Nombre de la que escribe 🩷","2. ¿Qué es lo más bonito que te ha aportado este espacio?"\r\n';
test('conserva orden y citas multilínea sin exponer apellidos', () => {
  const items = selectedTestimonials(header + 'Ana Pérez,"Hola, ""Luna""\nGracias"\nB,Texto\n,Sin nombre\nC,');
  assert.deepEqual(items.map(item => item.name), ['Ana', 'B']);
  assert.equal(items[0].quote, 'Hola, "Luna"\nGracias');
  assert.ok(!JSON.stringify(items).includes('Pérez'));
});
test('limita la selección a las filas 3 a 8 y comprueba las preguntas', () => {
  const rows = Array.from({length: 7}, (_, i) => 'A' + i + ',Texto').join('\n');
  assert.equal(selectedTestimonials(header + rows).length, 6);
  assert.equal(selectedTestimonials(header + '\n' + rows).length, 5);
  assert.deepEqual(selectedTestimonials(rows), []);
});
