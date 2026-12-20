import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { resolveReply, getReply } from './engine.ts';
import { activeCampaign } from '../data/campaign.ts';
import type { Campaign } from '../data/campaign.ts';
import { luna } from '../data/luna.ts';
import { permanentFaq } from '../data/faq.ts';
import { limaDate, rateForPaymentDate, officialFormUrl } from './campaign.ts';

const now = new Date('2026-11-28T17:00:00Z');
const reply = (message: string) => resolveReply(message, activeCampaign, now);

test('la bienvenida presenta el taller integral antes de preguntar y ofrece tres caminos', () => {
  const greeting = luna.chat.greeting;
  assert.ok(greeting.startsWith('¡Hola! 💗 Bienvenida a SOLO MUJERES'));
  for (const topic of ['confianza', 'presencia', 'sensualidad', 'conexión contigo misma']) assert.ok(greeting.includes(topic));
  assert.ok(greeting.indexOf('confianza') < greeting.indexOf('Cuéntame'));
  assert.deepEqual([...luna.chat.welcomeReplies], ['¿Qué es SOLO MUJERES?', '¿Qué horario es para mí?', 'Quiero inscribirme']);
});

test('las consultas de horarios y niveles muestran ambos turnos de enero de 2027', () => {
  for (const question of ['Horarios', '¿Hay un segundo horario?', '¿Tienes otra hora?', '¿Hay niveles?', 'All Levels Introductorio', 'Nivel retador', '¿Hay clases a las 7:30?']) {
    const answer = reply(question);
    assert.ok(answer.text.includes(activeCampaign.startLabel), question);
    assert.ok(answer.text.includes(activeCampaign.days), question);
    for (const slot of activeCampaign.schedules) {
      assert.ok(answer.text.includes(slot.time), question);
      assert.ok(answer.text.includes(slot.level), question);
    }
    assert.ok(!answer.text.includes('No hay un segundo horario'), question);
    assert.equal(answer.action, undefined, question);
  }
  assert.ok(reply('¿Dónde son las clases?').text.includes(activeCampaign.address));
  assert.ok(!reply('Horarios').text.includes('22/11'));
});

test('los tres precios identifican audiencia, campaña y ventanas de pago', () => {
  const answer = reply('¿Cuánto cuesta el taller?').text;
  for (const amount of ['S/160', 'S/170', 'S/190']) assert.ok(answer.includes(amount));
  for (const rate of activeCampaign.rates) assert.ok(answer.includes(rate.datesLabel));
  assert.ok(answer.includes(activeCampaign.label));
  assert.equal(reply('Precio de una clase privada').text, luna.chat.privatePrice);
  assert.equal(reply('Precio de clases sueltas').text, luna.chat.dropInPrice);
  assert.equal(reply('Precio de Inside Session').text, luna.chat.insidePrice);
});

test('los servicios activos se explican sin ofrecer Uno a uno + Coaching', () => {
  assert.equal(reply('Inside Session').text, luna.chat.insideReply);
  assert.equal(reply('¿Qué es coaching?').text, luna.chat.insideReply);
  assert.equal(reply('Clases privadas').text, luna.chat.privateReply);
  assert.ok(reply('¿Qué son las clases sueltas?').text.includes(luna.dropIn.description));
  for (const message of ['Quiero inscribirme en Inside Session', 'Horarios de Inside Session', 'Formulario para clases privadas']) {
    const answer = reply(message);
    assert.equal(answer.action?.kind, 'whatsapp', message);
    assert.ok(!answer.text.includes('7:30') && !answer.text.includes('12 de enero'), message);
    assert.notEqual(answer.action?.href, activeCampaign.formUrl, message);
  }
  for (const message of ['Uno a uno + Coaching', 'Precio coaching 1 a 1']) {
    assert.equal(reply(message).text, luna.chat.futureService);
    assert.equal(reply(message).action, undefined);
  }
});

test('las tarifas tienen límites inclusivos y usan la fecha de pago en Lima', () => {
  const at = (date: string) => new Date(`${date}T17:00:00Z`);
  assert.equal(rateForPaymentDate(activeCampaign, 'current', at('2026-11-19')), null);
  assert.equal(rateForPaymentDate(activeCampaign, 'current', at('2026-11-20'))?.amountCents, 16000);
  assert.equal(rateForPaymentDate(activeCampaign, 'current', at('2026-12-05'))?.amountCents, 16000);
  assert.equal(rateForPaymentDate(activeCampaign, 'new', at('2026-12-05'))?.amountCents, 17000);
  assert.equal(rateForPaymentDate(activeCampaign, 'new', at('2026-12-31'))?.amountCents, 17000);
  assert.equal(rateForPaymentDate(activeCampaign, 'new', at('2027-01-01'))?.amountCents, 19000);
  // No se inventa una promoción para alumnas actuales entre el 6 y el 31 de diciembre.
  assert.equal(rateForPaymentDate(activeCampaign, 'current', at('2026-12-06')), null);
  assert.equal(limaDate(new Date('2026-12-06T04:59:59Z')), '2026-12-05');
  assert.equal(rateForPaymentDate(activeCampaign, 'current', new Date('2026-12-06T04:59:59Z'))?.amountCents, 16000);
  assert.equal(rateForPaymentDate(activeCampaign, 'current', new Date('2026-12-06T05:00:00Z')), null);
});

test('cambiar de campaña cambia precios y fechas sin alterar la base permanente', () => {
  const original = JSON.stringify(permanentFaq);
  const next: Campaign = {
    ...activeCampaign, id: 'prueba-futura', period: '2027-03', label: 'Convocatoria de prueba',
    name: 'Campaña de prueba', startLabel: 'Fecha de prueba', days: 'Días de prueba',
    schedules: [{ id: 'prueba', time: 'Horario de prueba', level: 'Nivel de prueba' }],
    rates: [{ audience: 'all', audienceLabel: 'Tarifa de prueba', amountCents: 23000, startsOn: '2027-02-01', endsOn: null, datesLabel: 'periodo de prueba' }],
  };
  const answer = resolveReply('Precios', next, new Date('2027-02-10T17:00:00Z')).text;
  assert.ok(answer.includes('S/230'));
  assert.ok(!answer.includes('S/160') && !answer.includes('S/170') && !answer.includes('enero'));
  assert.ok(resolveReply('Horarios', next, now).text.includes('Horario de prueba'));
  const changedSchedule = resolveReply('¿Hay otro horario?', next, now).text;
  assert.ok(changedSchedule.includes('Nivel de prueba'));
  assert.ok(!changedSchedule.includes('Introductorio') && !changedSchedule.includes('7:30'));
  assert.equal(JSON.stringify(permanentFaq), original);
  assert.ok(permanentFaq.every((item) => !/S\/\d|enero de 2027|12 de enero/.test(item.answer)));
});

test('las campañas vencidas no ofrecen sus precios ni formulario como vigentes', () => {
  const after = new Date('2027-02-01T05:00:00Z');
  assert.equal(resolveReply('Precios', activeCampaign, after).text, luna.chat.expiredCampaign);
  assert.equal(resolveReply('Quiero inscribirme', activeCampaign, after).text, luna.chat.expiredCampaign);
  assert.equal(resolveReply('Segundo horario', activeCampaign, after).text, luna.chat.expiredCampaign);
  assert.equal(resolveReply('All Levels Retador', activeCampaign, after).text, luna.chat.expiredCampaign);
  assert.equal(rateForPaymentDate(activeCampaign, 'new', after), null);
  assert.equal(resolveReply('Nunca he bailado', activeCampaign, after).text, luna.experience.beginners);
});

test('la inscripción deriva a Luna mientras falta el formulario definitivo', () => {
  const answer = resolveReply('Quiero inscribirme', { ...activeCampaign, formUrl: null }, now);
  assert.ok(answer.text.includes(luna.chat.enrollmentForm));
  assert.ok(answer.text.includes(luna.chat.formPending));
  assert.equal(answer.action?.label, luna.chat.registrationCta);
  assert.ok(answer.action?.href.startsWith(luna.whatsapp));
  assert.ok(!answer.action?.href.includes(luna.julyWorkshop.formUrl));
});

test('la campaña activa enlaza al formulario oficial de 2027 sin ofrecer el formulario histórico', () => {
  const formUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSfUKICKKvQZYcsU4XhR0zmPQ5EEpFZ_e046aBxMn2uL9r7UwA/viewform?usp=header';
  const answer = reply('Quiero inscribirme');
  assert.equal(activeCampaign.formUrl, formUrl);
  assert.equal(answer.action?.href, formUrl);
  assert.equal(answer.action?.kind, 'form');
  assert.equal(answer.action?.label, luna.chat.formCta);
  assert.ok(!answer.text.includes(luna.chat.formPending));
  assert.notEqual(answer.action?.href, luna.julyWorkshop.formUrl);
});

test('la inscripción explica los seis pasos y elegir un nivel no oculta el formulario', () => {
  for (const question of ['Quiero inscribirme', 'Quiero inscribirme en All Levels Introductorio']) {
    const answer = reply(question);
    assert.equal(answer.action?.href, activeCampaign.formUrl, question);
    for (const step of luna.enrollment.steps) assert.ok(answer.text.includes(step), question);
    assert.ok(answer.text.includes(luna.enrollment.confirmation), question);
    assert.ok(answer.text.includes('Completar el formulario sin pagar no reserva un cupo'), question);
  }
});

test('un formulario configurado se ofrece solo al avanzar con la inscripción', () => {
  const campaign = { ...activeCampaign, formUrl: 'https://forms.gle/formulario-de-prueba' };
  const answer = resolveReply('Quiero inscribirme', campaign, now);
  assert.equal(answer.action?.href, campaign.formUrl);
  assert.equal(answer.action?.kind, 'form');
  assert.equal(resolveReply('Conocer la experiencia', campaign, now).action, undefined);
  for (const formUrl of ['[AÑADIR ENLACE DEFINITIVO]', 'javascript:alert(1)', 'http://example.com/form', 'https://user:pass@example.com']) {
    assert.equal(officialFormUrl({ ...campaign, formUrl }), null);
  }
});

test('no se publican datos de pago ni se piden comprobantes en el chat', () => {
  const privateNumber = ['960', '834', '580'].join('');
  assert.ok(!JSON.stringify(luna).includes(privateNumber));
  for (const question of ['Hola', 'Precios', 'Yape', 'Plin', 'Pagos y reservas', '¿A qué número pago?', 'Quiero inscribirme']) {
    const answer = reply(question);
    assert.ok(!answer.text.includes(privateNumber));
  }
  assert.ok(reply('Yape').text.includes('No envíes datos personales ni comprobantes por este chat'));
});

test('ninguna declaración de pago o consulta de cupos confirma una inscripción', () => {
  for (const question of ['Ya pagué', '¿Mi inscripción está confirmada?', 'Ya adjunté el comprobante']) {
    assert.equal(reply(question).text, luna.chat.paymentStatus);
  }
  assert.equal(reply('¿Hay vacantes?').text, luna.chat.availability);
  assert.equal(reply('¿Puedo pagar después y mantener el precio de preventa?').text, luna.chat.priceRule);
});

test('la base integral y las políticas responden sin depender de campaña', () => {
  const cases = [
    ['Nunca he bailado', luna.experience.beginners],
    ['¿Cuántas clases incluye la mensualidad?', luna.experience.monthlyClasses], ['¿Qué debo llevar?', luna.experience.bring],
    ['¿Puedo congelar mi mensualidad?', luna.enrollment.conditions.freezing.text],
    ['¿Qué pasa si llego tarde?', luna.enrollment.conditions.punctuality.text],
    ['¿Puedo recuperar una clase?', luna.enrollment.conditions.attendance.text],
    ['No quiero aparecer en fotos', luna.enrollment.conditions.audiovisual.text],
  ];
  for (const [question, expected] of cases) assert.equal(reply(question).text, expected, question);
  for (const dimension of luna.experience.dimensions) assert.equal(reply(dimension.keywords[0]).text, dimension.text);
  assert.ok(reply('Conocer la experiencia').text.includes(luna.experience.beyond));
});

test('situaciones médicas, excepciones y consultas desconocidas derivan sin compartir datos del mensaje', () => {
  const medical = reply('Tengo una lesión y estoy en recuperación');
  assert.ok(medical.text.includes('habla directamente con Luna'));
  assert.ok(medical.action?.href.startsWith(luna.whatsapp));
  assert.equal(reply('Quiero una excepción').text, luna.chat.exception);
  const unknown = reply('Necesito una información personalizada & especial');
  assert.equal(unknown.text, luna.chat.fallback);
  assert.ok(!decodeURIComponent(unknown.action!.href).includes('personalizada'));
});

test('el archivo de julio se identifica como histórico y las condiciones nuevas no se pierden', () => {
  assert.ok(reply('Precio de julio').text.includes(luna.chat.julyPrefix));
  assert.ok(reply('Precio de julio').text.includes(luna.chat.julyReminder));
  const keys = luna.enrollment.groups.flatMap((group) => [...group.items]);
  assert.deepEqual([...keys].sort(), Object.keys(luna.enrollment.conditions).sort());
  assert.equal(new Set(keys).size, keys.length);
});

test('el build no contiene el número de pago privado', { skip: !readdirSync('.').includes('dist') }, () => {
  const privateNumber = ['960', '834', '580'].join('');
  for (const file of readdirSync('dist/assets').filter((name) => name.endsWith('.js'))) {
    assert.ok(!readFileSync(`dist/assets/${file}`, 'utf8').includes(privateNumber), file);
  }
});

test('getReply mantiene su contrato asíncrono', async () => {
  assert.equal((await getReply('Conocer la experiencia')).text, reply('Conocer la experiencia').text);
});

test('los cupos agotados no ofrecen reserva y el turno introductorio mantiene su formulario', () => {
  for (const question of ['Formulario del horario retador', 'Reservar clases particulares']) {
    const answer = reply(question);
    assert.match(answer.text, /SOLD OUT|agotados/);
    assert.equal(answer.action, undefined);
  }
  assert.equal(reply('Quiero inscribirme en All Levels Introductorio').action?.href, activeCampaign.formUrl);
  assert.match(reply('¿Es solo para mujeres?').text, /solo para mujeres/);
});

test('la guía de SOLO MUJERES orienta según experiencia y cupos', () => {
  const about = reply(luna.chat.welcomeReplies[0]);
  assert.match(about.text, /por y para mujeres/);
  const guide = reply(about.suggestions![0]);
  assert.equal(guide.suggestions?.length, 3);
  const [start, resume, challenge] = guide.suggestions!.map(reply);
  for (const result of [start, resume]) {
    assert.match(result.text, /Introductorio.*7:30/);
    assert.ok(result.suggestions?.includes('Quiero inscribirme'));
  }
  assert.match(challenge.text, /Retador.*8:30/);
  assert.match(challenge.text, /SOLD OUT/);
  assert.ok(!challenge.suggestions?.includes('Quiero inscribirme'));
  assert.equal(challenge.action, undefined);
});

test('la guía respeta cambios de cupo y fin de campaña', () => {
  const campaign = { ...activeCampaign, schedules: activeCampaign.schedules.map(slot => ({ ...slot, soldOut: false })) };
  assert.doesNotMatch(resolveReply('Ya bailo', campaign, now).text, /SOLD OUT/);
  const expired = resolveReply('¿Qué horario es para mí?', campaign, new Date('2027-02-03T12:00:00Z'));
  assert.equal(expired.text, luna.chat.expiredCampaign);
  assert.deepEqual(expired.suggestions, ['Hablar con Luna']);
});

test('distingue una sesión privada del proceso mensual y de coaching', () => {
  for (const question of ['Clases particulares', 'Proceso 1 a 1', 'Precio de una clase particular']) {
    const answer = reply(question);
    assert.match(answer.text, /mensual 1 a 1/);
    assert.match(answer.text, /agotados/);
    assert.equal(answer.action, undefined);
  }
  const single = reply('Quiero reservar una clase privada');
  assert.match(single.text, /sin compromiso mensual/);
  assert.equal(single.action?.kind, 'whatsapp');
  const comparison = reply('¿Qué diferencia hay entre clases particulares y privadas?');
  assert.match(comparison.text, /una sola sesión/);
  assert.match(comparison.text, /todo el mes/);
  assert.deepEqual(comparison.suggestions, ['Clases privadas', 'Clases particulares']);
  assert.equal(reply('Uno a uno + Coaching').text, luna.chat.futureService);
});
