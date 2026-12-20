import type { Campaign, CampaignRate } from '../data/campaign.ts';

export function limaDate(now: Date): string {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Lima', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now);
  const value = (type: string) => parts.find((part) => part.type === type)!.value;
  return `${value('year')}-${value('month')}-${value('day')}`;
}

export function isCampaignExpired(campaign: Campaign, now: Date): boolean {
  return limaDate(now).slice(0, 7) > campaign.period;
}

/** Orientación con fechas inclusivas; no verifica la condición de alumna ni reserva un precio. */
export function rateForPaymentDate(campaign: Campaign, audience: 'current' | 'new', paidAt: Date): CampaignRate | null {
  if (isCampaignExpired(campaign, paidAt)) return null;
  const date = limaDate(paidAt);
  return campaign.rates.find((rate) => (rate.audience === audience || rate.audience === 'all') && date >= rate.startsOn && (!rate.endsOn || date <= rate.endsOn)) ?? null;
}

export function formatPrice(amountCents: number): string {
  return `S/${(amountCents / 100).toLocaleString('es-PE', { minimumFractionDigits: amountCents % 100 ? 2 : 0, maximumFractionDigits: 2 })}`;
}

export function campaignPrices(campaign: Campaign): string {
  return `${campaign.name} (${campaign.label}):\n\n${campaign.rates.map((rate) => `${formatPrice(rate.amountCents)} — ${rate.audienceLabel}, ${rate.datesLabel}.`).join('\n')}`;
}

export function campaignSchedule(campaign: Campaign): string {
  return `${campaign.days}:\n${campaign.schedules.map((slot) => `${slot.time} — ${slot.level}${slot.soldOut ? ' (SOLD OUT)' : ''}.`).join('\n')}`;
}

export function officialFormUrl(campaign: Campaign): string | null {
  if (!campaign.formUrl) return null;
  try {
    const url = new URL(campaign.formUrl);
    if (url.protocol !== 'https:' || url.username || url.password || /\[|\]/.test(campaign.formUrl)) return null;
    return url.href;
  } catch { return null; }
}
