import { luna } from './luna.ts';
import type { Campaign } from './campaign.ts';
import { campaignPrices, campaignSchedule, isCampaignExpired } from '../chatbot/campaign.ts';

export type FaqEntry = {
  id: string;
  keywords: readonly string[];
  answer: string;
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
  { id: 'beginners', keywords: ['experiencia previa', 'nunca he bailado', 'nunca baile', 'no se bailar', 'sin experiencia', 'principiante', 'principiantes', 'necesito experiencia'], answer: experience.beginners },
  { id: 'beyond', keywords: ['ademas de bailar', 'mas alla', 'solo coreografias', 'solamente coreografias', 'solo aprender', 'que se trabaja', 'que puedo desarrollar', 'desarrollo personal'], answer: experience.beyond },
  ...experience.dimensions.map((dimension, index) => ({ id: `dimension-${index}`, keywords: dimension.keywords, answer: dimension.text })),
  { id: 'experience', keywords: ['conocer la experiencia', 'la experiencia', 'que es el taller', 'en que consiste', 'propuesta', 'integral', 'que ofrecen'], answer: `${experience.overview}\n\n${experience.beyond}` },
  { id: 'private', keywords: ['privada', 'privadas', 'privado', 'privados'], answer: luna.chat.privateReply, action: 'whatsapp' },
  { id: 'future-service', keywords: ['uno a uno coaching', 'uno a uno', '1 a 1', '1:1'], answer: luna.chat.futureService },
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
  const routing: readonly FaqEntry[] = [
    { id: 'payment-status', keywords: ['ya pague', 'ya hice el pago', 'pago verificado', 'mi pago', 'confirmada', 'confirmado', 'confirmacion', 'ya envie', 'ya adjunte', 'verificar pago', 'verifica mi pago'], answer: luna.chat.paymentStatus, action: 'whatsapp' },
    { id: 'july', keywords: ['julio'], answer: `${luna.chat.julyPrefix} ${july.schedule}. ${july.priceLabel}: ${july.price}. ${luna.chat.julyReminder}`, action: 'whatsapp' },
    { id: 'historical', keywords: ['oct dic', 'octubre', 'cierre de ano', 'taller de 2026'], answer: luna.chat.historicalCampaign, action: 'whatsapp' },
    { id: 'individual', keywords: ['clase particular', 'clases particulares', 'particulares'], answer: luna.individualClass.soldOut ? 'Las clases particulares tienen todos los cupos agotados.' : 'Consulta con Luna los horarios de clases particulares.', action: luna.individualClass.soldOut ? undefined : 'whatsapp' },
    { id: 'women', keywords: ['solo mujeres', 'solo para mujeres', 'hombres', 'varones'], answer: 'El Taller Coreográfico es solo para mujeres.' },
    { id: 'inside-price', keywords: prices, context: ['inside', 'insight', 'coaching'], answer: luna.chat.insidePrice, action: 'whatsapp' },
    { id: 'private-price', keywords: prices, context: ['privada', 'privadas', 'privado', 'privados', 'personal', 'personales'], answer: luna.chat.privatePrice, action: 'whatsapp' },
    { id: 'drop-in-price', keywords: prices, context: ['suelta', 'sueltas', '22/11', '22 de noviembre', 'miraflores'], answer: luna.chat.dropInPrice, action: 'whatsapp' },
    { id: 'drop-in', keywords: ['suelta', 'sueltas', '22/11', '22 de noviembre', 'miraflores'], answer: `${luna.dropIn.description} ${luna.dropIn.participation}`, action: 'whatsapp' },
    ...permanentFaq.filter((entry) => ['private', 'inside'].includes(entry.id)),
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
