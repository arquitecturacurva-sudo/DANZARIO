import { getFaq } from '../data/faq.ts';
import { activeCampaign } from '../data/campaign.ts';
import type { Campaign } from '../data/campaign.ts';
import { luna, whatsappUrl } from '../data/luna.ts';
import { officialFormUrl } from './campaign.ts';

export type Reply = { text: string; suggestions?: readonly string[]; action?: { label: string; href: string; kind?: 'whatsapp' | 'form' } };

const normalize = (text: string) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9:/]+/g, ' ').trim();

export function resolveReply(message: string, campaign: Campaign = activeCampaign, now = new Date()): Reply {
  const input = ` ${normalize(message)} `;
  const contains = (word: string) => input.includes(` ${normalize(word)} `);
  const match = getFaq(campaign, now).find((entry) => entry.keywords.some(contains) && (!entry.context || entry.context.some(contains)));
  if (match?.action === 'registration') {
    const formUrl = officialFormUrl(campaign);
    return {
      text: formUrl ? match.answer : `${match.answer}\n\n${luna.chat.formPending}`,
      action: formUrl ? { label: luna.chat.formCta, href: formUrl, kind: 'form' } : {
        label: luna.chat.registrationCta,
        href: whatsappUrl(`Hola, Luna. Me interesa ${campaign.name}. ¿Me compartes el formulario oficial y confirmas la disponibilidad y la tarifa que me corresponde?`), kind: 'whatsapp',
      },
    };
  }
  const needsHandoff = !match || match.action === 'whatsapp';
  return {
    ...(match?.suggestions && { suggestions: match.suggestions }),
    text: match?.answer ?? luna.chat.fallback,
    ...(needsHandoff ? {
      action: { label: luna.chat.whatsappCta, href: whatsappUrl('Hola, Luna. Vengo de tu página y quisiera consultar sobre el taller o mi inscripción.'), kind: 'whatsapp' },
    } : {}),
  };
}

export async function getReply(message: string): Promise<Reply> {
  // Contrato independiente de React. Sustituir por una API segura para conectar un LLM.
  await new Promise((resolve) => setTimeout(resolve, 700));
  return resolveReply(message);
}
