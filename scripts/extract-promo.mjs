import fs from 'fs';

function extractAppData(html) {
  const marker = 'window.__APP_DATA__ = ';
  const start = html.indexOf(marker);
  if (start === -1) return null;
  const jsonStart = start + marker.length;
  let depth = 0;
  let inString = false;
  let escape = false;
  for (let i = jsonStart; i < html.length; i++) {
    const ch = html[i];
    if (inString) {
      if (escape) escape = false;
      else if (ch === '\\') escape = true;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') {
      inString = true;
      continue;
    }
    if (ch === '{') depth++;
    if (ch === '}') {
      depth--;
      if (depth === 0) return JSON.parse(html.slice(jsonStart, i + 1));
    }
  }
  return null;
}

const promo = extractAppData(fs.readFileSync('_promo.html', 'utf8'));
console.log('promo products:', promo.products.length);
promo.products.forEach((p) => {
  const v = p.variant || p.formatted?.available;
  console.log('-', p.name, v?.amount || v?.formatted?.amount, p.preview?.image_url?.slice(0, 60));
});
