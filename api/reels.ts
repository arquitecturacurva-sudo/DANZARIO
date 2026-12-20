import type { IncomingMessage, ServerResponse } from 'node:http';
import { csvRows, driveImage } from '../lib/sheets.js';

const sheet = 'https://docs.google.com/spreadsheets/d/1Sz00iAdIVZLkQwZak8YP_wsPaeg93dsIGmkSwMwO-J4/gviz/tq?tqx=out:csv&gid=1808363735&headers=1&range=A1:E4';

export function selectedReels(csv: string) {
  const [header, ...rows] = csvRows(csv);
  if (header?.[3] !== 'Reel de Instagram') throw new Error('Encabezado inesperado');
  const slots = new Set<number>();
  return rows.slice(0, 3).flatMap(([order, category, title, url = '', cover]) => {
    const code = url.match(/^https:\/\/(?:www\.)?instagram\.com\/reel\/([\w-]+)\/?(?:[?#].*)?$/i)?.[1];
    const slot = Number(order);
    if (!code || !category || !title || ![1, 2, 3].includes(slot) || slots.has(slot)) return [];
    slots.add(slot);
    return [{ slot, category: category.toUpperCase(), title, href: 'https://www.instagram.com/reel/' + code + '/', image: driveImage(cover, 's720') }];
  }).sort((a, b) => a.slot - b.slot);
}

export default async function reels(_req: IncomingMessage, res: ServerResponse) {
  try {
    const response = await fetch(sheet, { signal: AbortSignal.timeout(6000) });
    if (!response.ok || !response.headers.get('content-type')?.includes('text/csv')) throw new Error('Hoja no disponible');
    const items = selectedReels(await response.text());
    res.setHeader('Cache-Control', 'public, max-age=60, s-maxage=120');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(items));
  } catch {
    res.writeHead(503).end();
  }
}
