/** Solo información pública y temporal. Sustituye este objeto al cambiar de convocatoria. */
export type CampaignRate = {
  audience: 'current' | 'new' | 'all';
  audienceLabel: string;
  amountCents: number;
  startsOn: string;
  endsOn: string | null;
  datesLabel: string;
};

export type Campaign = {
  id: string;
  period: string;
  label: string;
  name: string;
  startsOn: string;
  startLabel: string;
  venue: string;
  address: string;
  schedule: string;
  formUrl: string | null;
  rates: readonly CampaignRate[];
};

export const activeCampaign: Campaign = {
  id: 'enero-2027',
  period: '2027-01',
  label: 'Enero 2027',
  name: 'Taller Coreográfico 2027 — Preventa de verano',
  startsOn: '2027-01-12',
  startLabel: 'Martes 12 de enero de 2027',
  venue: 'Garage Studio',
  address: 'Av. San Martín 209, Barranco, Lima',
  schedule: 'Martes y jueves · 8:30–9:30 pm',
  formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfUKICKKvQZYcsU4XhR0zmPQ5EEpFZ_e046aBxMn2uL9r7UwA/viewform',
  rates: [
    { audience: 'current', audienceLabel: 'Preventa para alumnas actuales', amountCents: 16000, startsOn: '2026-11-20', endsOn: '2026-12-05', datesLabel: 'del 20 de noviembre al 5 de diciembre de 2026' },
    { audience: 'new', audienceLabel: 'Preventa para alumnas nuevas', amountCents: 17000, startsOn: '2026-12-05', endsOn: '2026-12-31', datesLabel: 'del 5 al 31 de diciembre de 2026' },
    { audience: 'all', audienceLabel: 'Precio regular', amountCents: 19000, startsOn: '2027-01-01', endsOn: null, datesLabel: 'a partir del 1 de enero de 2027' },
  ],
};
