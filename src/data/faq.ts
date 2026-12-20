import { luna } from './luna.ts';
import type { Campaign } from './campaign.ts';
import { campaignPrices, campaignSchedule, isCampaignExpired } from '../chatbot/campaign.ts';

export type FaqEntry = {
  id: string;
  keywords: readonly string[];
  answer: string;
  suggestions?: readonly string[];
  context?: readonly string[];
  action?: 'whatsapp' | 'registration';
};

const prices = ['precio', 'precios', 'costo', 'costos', 'cuesta', 'cuestan', 'cuanto cuesta', 'cuanto pago', 'cuanto debo pagar', 'cuanto vale', 'tarifa', 'tarifas', 'preventa', 'promocion', 'soles', 'inversion'];
const schedules = ['horario', 'horarios', 'hora', 'horas', 'cuando', 'dias', 'martes', 'jueves', 'inicio', 'fecha', 'fechas'];
const locations = ['donde', 'direccion', 'direcciones', 'sede', 'sedes', 'ubicacion', 'lugar', 'lugares', 'barranco', 'garage'];
const conditions = luna.enrollment.conditions;
const experience = luna.experience;

// La base permanente no contiene las tarifas, fechas ni datos de pago de una campaña.
export const permanentFaq: readonly FaqEntry[] = [
  { id: 'human', keywords: ['hablar con luna', 'hablar con alguien', 'humano', 'persona real', 'contacto', 'whatsapp', 'colaboracion', 'colaboraciones', 'viajes', 'contratar'], answer: luna.chat.handoff, action: 'whatsapp' },
  { id: 'exceptions', keywords: ['excepcion', 'excepciones', 'descuento especial', 'permiso especial'], answer: luna.chat.exception, action: 'whatsapp' },
  { id: 'freezing', keywords: ['congelar', 'congelamiento', 'congelo', 'congelacion', 'pausar mi mensualidad', 'suspender mi mensualidad'], answer: conditions.freezing.text, action: 'whatsapp' },
  { id: 'health', keywords: ['lesion', 'lesiones', 'lesionada', 'salud', 'medica', 'medico', 'molestia fisica', 'recuperacion fisica', 'operacion', 'me duele', 'dolor'], answer: `${conditions.health.text} Para revisar tu caso, habla directamente con Luna; no envíes información médica por este chat.`, action: 'whatsapp' },
  { id: 'cancellation', keywords: ['cancelar', 'cancelo', 'cancelacion', 'cancelaciones', 'penalidad', 'multa'], answer: `${conditions.cancellation.text} ${conditions.refunds.text}`, action: 'whatsapp' },
  { id: 'refunds', keywords: ['devolucion', 'devoluciones', 'reembolso', 'reembolsos', 'devolver', 'devuelven'], answer: conditions.refunds.text, action: 'whatsapp' },
  { id: 'transfer', keywords: ['ceder', 'cesion', 'transferir mi cupo', 'traspasar', 'otra persona', 'cambiar participante'], answer: conditions.transfer.text, action: 'whatsapp' },
  { id: 'attendance', keywords: ['recuperar una clase', 'recuperar clases', 'recuperar la clase', 'recuperacion de clases', 'falto', 'faltar', 'inasistencia', 'no puedo asistir', 'no pude asistir', 'perdi una clase'], answer: conditions.attendance.text },
  { id: 'photos', keywords: ['foto', 'fotos', 'fotografias', 'video', 'videos', 'grabar', 'grabacion', 'aparecer'], answer: conditions.audiovisual.text },
  { id: 'punctuality', keywords: ['puntualidad', 'llegar', 'llego', 'tarde', 'tolerancia', 'calentamiento', '30 minutos'], answer: conditions.punctuality.text },
  { id: 'respect', keywords: ['respeto', 'convivencia', 'trato', 'ambiente'], answer: conditions.respect.text },
  { id: 'monthly-classes', keywords: ['cuantas clases', 'cuantas sesiones', 'seis clases', '6 clases', 'clases al mes', 'incluye la mensualidad'], answer: experience.monthlyClasses },
  { id: 'bring', keywords: ['que llevo', 'que llevar', 'debo llevar', 'necesito llevar', 'ropa', 'agua', 'vestimenta'], answer: experience.bring },
  { id: 'about-solo', keywords: ['que es solo mujeres', 'que es el taller solo mujeres', 'cuentame sobre solo mujeres'], answer: luna.chat.aboutWorkshop, suggestions: ['¿Qué horario es para mí?', 'Quiero inscribirme', 'Hablar con Luna'] },
  { id: 'beginners', keywords: ['experiencia previa', 'nunca he bailado', 'nunca baile', 'no se bailar', 'sin experiencia', 'principiante', 'principiantes', 'necesito experiencia'], answer: experience.beginners },
  { id: 'beyond', keywords: ['ademas de bailar', 'mas alla', 'solo coreografias', 'solamente coreografias', 'solo aprender', 'que se trabaja', 'que puedo desarrollar', 'desarrollo personal'], answer: experience.beyond },
  ...experience.dimensions.map((dimension, index) => ({ id: `dimension-${index}`, keywords: dimension.keywords, answer: dimension.text })),
  { id: 'experience', keywords: ['conocer la experiencia', 'la experiencia', 'que es el taller', 'en que consiste', 'propuesta', 'integral', 'que ofrecen'], answer: `${experience.overview}\n\n${experience.beyond}` },
  { id: 'private', keywords: ['privada', 'privadas', 'privado', 'privados'], answer: luna.chat.privateReply, action: 'whatsapp' },
  { id: 'future-service', keywords: ['uno a uno', '1 a 1', '1:1'], context: ['coaching'], answer: luna.chat.futureService },
  { id: 'inside', keywords: ['inside session', 'inside', 'insight session', 'coaching'], answer: luna.chat.insideReply, action: 'whatsapp' },
  { id: 'terms', keywords: ['condiciones', 'terminos', 'reglas', 'politicas', 'politica'], answer: luna.chat.termsSummary, action: 'whatsapp' },
  { id: 'hello', keywords: ['hola', 'buenas', 'buenos dias', 'buenas tardes', 'buenas noches'], answer: luna.chat.greeting },
];

/** Regenera los hechos temporales con el objeto de campaña y la fecha actuales. */
export function getFaq(campaign: Campaign, now: Date): readonly FaqEntry[] {
  const expired = isCampaignExpired(campaign, now);
  const campaignAnswer = (answer: string) => expired ? luna.chat.expiredCampaign : answer;
  const scheduleAnswer = campaignAnswer(`${campaign.label}\n${campaignSchedule(campaign)}\n\nInicio: ${campaign.startLabel}. ${experience.monthlyClasses}`);
  const july = luna.julyWorkshop;
  const guide: FaqEntry[] = [
    { id: 'choose', keywords: ['que horario es para mi', 'que horario me recomiendas', 'como elegir mi horario', 'como elegir tu horario', 'que horario elegir', 'que nivel me recomiendas', 'que turno me conviene', 'cual es mi horario ideal'],
      answer: campaignAnswer('Ambos horarios son All Levels. Puedes aprender a tu ritmo en los dos. ¿Qué describe mejor tu momento con el baile?'),
      suggestions: expired ? ['Hablar con Luna'] : ['Estoy empezando', 'Estoy retomando', 'Ya bailo y busco retos'] },
  ];
  for (const [id, keywords, reason] of [
    ['introductorio', ['estoy empezando', 'recien empiezo', 'soy nueva', 'es mi primera vez'], 'Podrás familiarizarte con los movimientos, construir una base y ganar confianza paso a paso.'],
    ['introductorio', ['estoy retomando', 'quiero retomar', 'vuelvo a bailar', 'estoy regresando'], 'Podrás recuperar la confianza y volver a conectar con el movimiento a tu ritmo. Luna adapta el trabajo a las necesidades del grupo.'],
    ['retador', ['ya bailo', 'soy alumna actual', 'busco retos', 'busco nuevos retos', 'llevo tiempo bailando'], 'Explorarás coreografías con cambios de energía y nuevos desafíos de interpretación, musicalidad y movimiento.'],
  ] as const) {
    const slot = campaign.schedules.find(item => item.id === id);
    const full = slot?.soldOut;
    const status = full ? 'Este turno está agotado (SOLD OUT). Puedes preguntarle a Luna por próximas fechas.' : 'Confirma el cupo con Luna antes de inscribirte.';
    guide.push({
      id: keywords[0], keywords,
      answer: campaignAnswer(slot ? `Por lo que me cuentas, te recomiendo ${slot.level} (${slot.time}).\n\n${reason}\n\n${status}` : scheduleAnswer),
      suggestions: expired ? ['Hablar con Luna'] : full || !slot ? ['Hablar con Luna', 'Horarios'] : ['Hablar con Luna', 'Quiero inscribirme', 'Horarios'],
    });
  }
  const privateWords = ['privada', 'privadas', 'privado', 'privados'];
  const individualWords = ['clase particular', 'clases particulares', 'particulares', 'uno a uno', '1 a 1', '1:1', 'proceso mensual'];
  const availability = luna.individualClass.soldOut ? ' Los cupos de clases particulares están agotados.' : '';
  const routing: readonly FaqEntry[] = [
    { id: 'payment-status', keywords: ['ya pague', 'ya hice el pago', 'pago verificado', 'mi pago', 'confirmada', 'confirmado', 'confirmacion', 'ya envie', 'ya adjunte', 'verificar pago', 'verifica mi pago'], answer: luna.chat.paymentStatus, action: 'whatsapp' },
    { id: 'july', keywords: ['julio'], answer: `${luna.chat.julyPrefix} ${july.schedule}. ${july.priceLabel}: ${july.price}. ${luna.chat.julyReminder}`, action: 'whatsapp' },
    { id: 'historical', keywords: ['oct dic', 'octubre', 'cierre de ano', 'taller de 2026'], answer: luna.chat.historicalCampaign, action: 'whatsapp' },
    { id: 'compare-classes', keywords: privateWords, context: ['particular', 'particulares'], answer: luna.chat.classComparison + availability, suggestions: ['Clases privadas', 'Clases particulares'] },
    { id: 'private-price', keywords: prices, context: [...privateWords, 'personal', 'personales'], answer: luna.chat.privatePrice, action: 'whatsapp' },
    ...permanentFaq.filter(entry => entry.id === 'private'),
    { id: 'individual', keywords: individualWords, answer: luna.chat.individualReply + availability, action: luna.individualClass.soldOut ? undefined : 'whatsapp', suggestions: ['Clases privadas', 'Hablar con Luna'] },
    { id: 'women', keywords: ['solo mujeres', 'solo para mujeres', 'hombres', 'varones'], answer: 'El Taller Coreográfico es solo para mujeres.' },
    { id: 'inside-price', keywords: prices, context: ['inside', 'insight', 'coaching'], answer: luna.chat.insidePrice, action: 'whatsapp' },
    { id: 'drop-in-price', keywords: prices, context: ['suelta', 'sueltas', '22/11', '22 de noviembre', 'miraflores'], answer: luna.chat.dropInPrice, action: 'whatsapp' },
    { id: 'drop-in', keywords: ['suelta', 'sueltas', '22/11', '22 de noviembre', 'miraflores'], answer: `${luna.dropIn.description} ${luna.dropIn.participation}`, action: 'whatsapp' },
    ...permanentFaq.filter(entry => entry.id === 'inside'),
    ...guide,
    { id: 'price-deadline', keywords: ['pagar despues', 'pago despues', 'mantener el precio', 'mantener precio', 'fuera de preventa', 'guardar la preventa'], answer: campaignAnswer(luna.chat.priceRule), action: 'whatsapp' },
    { id: 'price', keywords: prices, answer: campaignAnswer(`${campaignPrices(campaign)}\n\n${luna.chat.priceRule}`), action: 'whatsapp' },
    { id: 'payment-deadline', keywords: ['pago', 'pagar', 'pagos'], context: ['cuando', 'plazo', 'limite', 'antes', 'fecha'], answer: campaignAnswer(`${conditions.payment.text} ${luna.chat.priceRule}`), action: 'whatsapp' },
    ...campaign.schedules.filter(slot => slot.soldOut).map(slot => ({
      id: 'full-' + slot.id, keywords: [slot.id, slot.level, slot.time, ...(slot.id === 'retador' ? ['retadora', 'segundo horario', '20:30', '8:30 a 9:30', 'las 8:30', '9:30', '21:30'] : [])], answer: scheduleAnswer,
    })),
    { id: 'registration', keywords: ['inscribirme', 'inscribir', 'inscripcion', 'inscripciones', 'formulario', 'formularios', 'reservar', 'reserva', 'reservas', 'renovar', 'quiero participar', 'quiero ir', 'quiero entrar', 'como me anoto', 'yape', 'plin', 'comprobante', 'adjuntar', 'datos personales', 'datos de pago', 'numero de pago', 'como pagar', 'como pago', 'pago', 'pagos', 'pagar'], answer: campaignAnswer(luna.chat.enrollmentForm), action: expired ? 'whatsapp' : 'registration' },
    { id: 'location', keywords: locations, answer: campaignAnswer(`${campaign.name}: ${campaign.venue}, ${campaign.address}.`) },
    { id: 'schedule', keywords: [...schedules, 'segundo horario', 'otro horario', 'otros horarios', 'otra hora', 'nivel', 'niveles', 'all levels', 'introductorio', 'introductoria', 'retador', 'retadora', '7:30', '8:30', '9:30', '19:30', '20:30', '21:30'], answer: scheduleAnswer },
    { id: 'availability', keywords: ['cupo', 'cupos', 'vacante', 'vacantes', 'disponibilidad'], answer: luna.chat.availability, action: 'whatsapp' },
    { id: 'campaign', keywords: ['enero', 'convocatoria', 'verano'], answer: campaignAnswer(`${campaign.name}.\n${campaignSchedule(campaign)}\nInicio: ${campaign.startLabel}. ${luna.chat.availability}`), action: 'whatsapp' },
    { id: 'workshop', keywords: ['taller', 'coreografico'], answer: `${experience.overview}\n\n${experience.beyond}` },
  ];
  // Casos personales y políticas preceden a las consultas temporales; los saludos quedan al final.
  return [...permanentFaq.filter((entry) => !['hello', 'private', 'inside'].includes(entry.id)), ...routing, ...permanentFaq.filter((entry) => entry.id === 'hello')];
}
