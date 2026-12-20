// A quoted cell may contain commas, escaped quotes or several paragraphs.
/** @param {string} csv @returns {string[][]} */
export function csvRows(csv) {
  const rows = [];
  let row = [], value = '', quoted = false;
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

export function driveImage(link = '', size = 's192-c') {
  const id = link.match(/^https:\/\/drive\.google\.com\/file\/d\/([\w-]+)(?:[/?#]|$)/)?.[1];
  return id ? 'https://lh3.googleusercontent.com/d/' + id + '=' + size : undefined;
}
