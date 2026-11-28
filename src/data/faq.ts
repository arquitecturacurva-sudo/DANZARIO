import { luna } from './luna.ts';
import type { Campaign } from './campaign.ts';
import { campaignPrices, isCampaignExpired } from '../chatbot/campaign.ts';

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
  { id: 'levels', keywords: ['nivel', 'niveles', 'all levels'], answer: experience.levels },
  { id: 'beyond', keywords: ['ademas de bailar', 'mas alla', 'solo coreografias', 'solamente coreografias', 'solo aprender', 'que se trabaja', 'que puedo desarrollar', 'desarrollo personal'], answer: experience.beyond },
  ...experience.dimensions.map((dimension, index) => ({ id: `dimension-${index}`, keywords: dimension.keywords, answer: dimension.text })),
  { id: 'experience', keywords: ['conocer la experiencia', 'la experiencia', 'que es el taller', 'en que consiste', 'propuesta', 'integral', 'que ofrecen'], answer: `${experience.overview}\n\n${experience.beyond}` },
  { id: 'private', keywords: ['privada', 'privadas', 'privado', 'privados'], answer: luna.chat.privateReply, action: 'whatsapp' },
  { id: 'coaching', keywords: ['coaching', 'personal', 'personales', '1 a 1', '1:1', 'paquete'], answer: luna.chat.coachingReply, action: 'whatsapp' },
  { id: 'terms', keywords: ['condiciones', 'terminos', 'reglas', 'politicas', 'politica'], answer: luna.chat.termsSummary, action: 'whatsapp' },
  { id: 'hello', keywords: ['hola', 'buenas', 'buenos dias', 'buenas tardes', 'buenas noches'], answer: luna.chat.greeting },
];

/** Regenera los hechos temporales con el objeto de campaña y la fecha actuales. */
export function getFaq(campaign: Campaign, now: Date): readonly FaqEntry[] {
  const expired = isCampaignExpired(campaign, now);
  const campaignAnswer = (answer: string) => expired ? luna.chat.expiredCampaign : answer;
  const july = luna.julyWorkshop;
  const routing: readonly FaqEntry[] = [
    { id: 'payment-status', keywords: ['ya pague', 'ya hice el pago', 'pago verificado', 'mi pago', 'confirmada', 'confirmado', 'confirmacion', 'ya envie', 'ya adjunte', 'verificar pago', 'verifica mi pago'], answer: luna.chat.paymentStatus, action: 'whatsapp' },
    { id: 'july', keywords: ['julio'], answer: `${luna.chat.julyPrefix} ${july.schedule}. ${july.priceLabel}: ${july.price}. ${luna.chat.julyReminder}`, action: 'whatsapp' },
    { id: 'historical', keywords: ['oct dic', 'octubre', 'cierre de ano', 'taller de 2026'], answer: luna.chat.historicalCampaign, action: 'whatsapp' },
    { id: 'private-price', keywords: prices, context: ['privada', 'privadas', 'privado', 'privados', 'coaching', 'personal', 'personales', '1 a 1', '1:1'], answer: luna.chat.privatePrice, action: 'whatsapp' },
    { id: 'drop-in', keywords: ['suelta', 'sueltas', '22/11', '22 de noviembre', 'miraflores'], answer: luna.chat.dropInPrice, action: 'whatsapp' },
    { id: 'price-deadline', keywords: ['pagar despues', 'pago despues', 'mantener el precio', 'mantener precio', 'fuera de preventa', 'guardar la preventa'], answer: campaignAnswer(luna.chat.priceRule), action: 'whatsapp' },
    { id: 'price', keywords: prices, answer: campaignAnswer(`${campaignPrices(campaign)}\n\n${luna.chat.priceRule}`), action: 'whatsapp' },
    { id: 'second-schedule', keywords: ['segundo horario', 'otro horario', 'otros horarios', 'otra hora'], answer: campaignAnswer(`${luna.chat.noOtherSchedule} ${campaign.schedule}.`), action: 'whatsapp' },
    { id: 'payment-deadline', keywords: ['pago', 'pagar', 'pagos'], context: ['cuando', 'plazo', 'limite', 'antes', 'fecha'], answer: campaignAnswer(`${conditions.payment.text} ${luna.chat.priceRule}`), action: 'whatsapp' },
    { id: 'registration', keywords: ['inscribirme', 'inscribir', 'inscripcion', 'inscripciones', 'formulario', 'formularios', 'reservar', 'reserva', 'reservas', 'renovar', 'quiero participar', 'quiero ir', 'quiero entrar', 'como me anoto', 'yape', 'plin', 'comprobante', 'adjuntar', 'datos personales', 'datos de pago', 'numero de pago', 'como pagar', 'como pago', 'pago', 'pagos', 'pagar'], answer: campaignAnswer(luna.chat.enrollmentForm), action: expired ? 'whatsapp' : 'registration' },
    { id: 'location', keywords: locations, answer: campaignAnswer(`${campaign.name}: ${campaign.venue}, ${campaign.address}.`) },
    { id: 'schedule', keywords: schedules, answer: campaignAnswer(`${campaign.label}: ${campaign.schedule}. Inicio: ${campaign.startLabel}. ${experience.monthlyClasses}`) },
    { id: 'availability', keywords: ['cupo', 'cupos', 'vacante', 'vacantes', 'disponibilidad'], answer: luna.chat.availability, action: 'whatsapp' },
    { id: 'campaign', keywords: ['enero', 'convocatoria', 'verano'], answer: campaignAnswer(`${campaign.name}. ${campaign.schedule}. Inicio: ${campaign.startLabel}. ${luna.chat.availability}`), action: 'whatsapp' },
    { id: 'workshop', keywords: ['taller', 'coreografico'], answer: `${experience.overview}\n\n${experience.beyond}` },
  ];
  // Casos personales y políticas preceden a las consultas temporales; los saludos quedan al final.
  return [...permanentFaq.filter((entry) => !['hello', 'private', 'coaching'].includes(entry.id)), ...routing, ...permanentFaq.filter((entry) => ['private', 'coaching', 'hello'].includes(entry.id))];
}
