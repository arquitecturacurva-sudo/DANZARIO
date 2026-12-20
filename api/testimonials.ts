import { csvRows, driveImage } from '../lib/sheets.js';
import type { IncomingMessage, ServerResponse } from 'node:http';

const sheet = 'https://docs.google.com/spreadsheets/d/1HmoyMNdt7aL3FzMUGehBCieaK0qwcpRGthqfIG8Dgz8/gviz/tq?tqx=out:csv&gid=0&headers=1&range=C2:E8';

export function selectedTestimonials(csv: string) {
  const [headers, ...rows] = csvRows(csv);
  if (!headers?.[0]?.startsWith('Nombre de la que escribe') ||
      !headers[1]?.includes('lo más bonito que te ha aportado este espacio')) return [];
  return rows.slice(0, 6).flatMap(([fullName, quote, link]) => {
    if (!fullName || !quote) return [];
    const parts = fullName.split(/\s+/);
    const initials = parts.slice(0, 2).map(part => Array.from(part)[0]).join('').toUpperCase();
    return [{ name: parts.join(' '), initials, quote, detail: '', image: driveImage(link) }];
  });
}

// Keep the Google request server-side so the carousel does not depend on CORS.
export default async function testimonials(_req: IncomingMessage, res: ServerResponse) {
  try {
    const items = await loadTestimonials();
    res.setHeader('Cache-Control', 'public, max-age=60, s-maxage=120');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(items));
  } catch {
    res.writeHead(503).end();
  }
}

export async function loadTestimonials() {
  const response = await fetch(sheet, { signal: AbortSignal.timeout(6000) });
  if (!response.ok || !response.headers.get('content-type')?.includes('text/csv')) {
    throw new Error('Hoja no disponible');
  }
  return selectedTestimonials(await response.text());
}
