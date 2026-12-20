import type { IncomingMessage, ServerResponse } from 'node:http';

const sheet = 'https://docs.google.com/spreadsheets/d/1HmoyMNdt7aL3FzMUGehBCieaK0qwcpRGthqfIG8Dgz8/gviz/tq?tqx=out:csv&gid=0&headers=1&range=C2:D8';

// A quoted cell may contain commas, escaped quotes or several paragraphs.
function csvRows(csv: string) {
  const rows: string[][] = [];
  let row: string[] = [], value = '', quoted = false;
  const input = csv.replace(/\r\n?/g, '\n') + '\n';
  for (let i = 0; i < input.length; i++) {
    const char = input[i];
    if (char === '"') {
      if (quoted && input[i + 1] === '"') {
        value += '"';
        i++;
      } else quoted = !quoted;
    } else if (!quoted && (char === ',' || char === '\n')) {
      row.push(value.trim());
      value = '';
      if (char === '\n') {
        rows.push(row);
        row = [];
      }
    } else value += char;
  }
  return quoted ? [] : rows;
}

// Only the six selected rows are eligible. Never send surnames to the browser.
export function selectedTestimonials(csv: string) {
  const [headers, ...rows] = csvRows(csv);
  if (!headers?.[0]?.startsWith('Nombre de la que escribe') ||
      !headers[1]?.includes('lo más bonito que te ha aportado este espacio')) return [];
  return rows.slice(0, 6).flatMap(([fullName, quote]) => {
    if (!fullName || !quote) return [];
    const name = fullName.split(/\s+/)[0];
    return [{ name, initials: Array.from(name)[0].toUpperCase(), quote, detail: '' }];
  });
}

// Keep the Google request server-side so the carousel does not depend on CORS.
export default async function testimonials(_req: IncomingMessage, res: ServerResponse) {
  try {
    const response = await fetch(sheet, { signal: AbortSignal.timeout(6000) });
    if (!response.ok || !response.headers.get('content-type')?.includes('text/csv')) {
      throw new Error('Hoja no disponible');
    }
    const items = selectedTestimonials(await response.text());
    res.setHeader('Cache-Control', 'public, max-age=60, s-maxage=120');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(items));
  } catch {
    res.writeHead(503).end();
  }
}
