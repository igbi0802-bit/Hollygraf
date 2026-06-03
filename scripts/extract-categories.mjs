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

const cat = extractAppData(fs.readFileSync('_category.html', 'utf8'));
console.log('category object:', JSON.stringify(cat.category, null, 2));

const prod = extractAppData(fs.readFileSync('_product.html', 'utf8'));
console.log('\nproduct object keys:', Object.keys(prod.product));
console.log('variant sample:', JSON.stringify(prod.product.variants?.[0], null, 2).slice(0, 800));

// homepage: extract category slug -> image from srcset near link
const home = fs.readFileSync('_site.html', 'utf8');
const slugs = [...new Set([...home.matchAll(/href="(\/shop\/cat\/[^"]+)"/g)].map((m) => m[1]))];
console.log('\nunique category slugs on home:', slugs);

for (const slug of slugs.slice(0, 3)) {
  const idx = home.indexOf(`href="${slug}"`);
  const chunk = home.slice(idx, idx + 4000);
  const img =
    chunk.match(/srcset="([^"]+)"/)?.[1]?.split(',')[0]?.trim().split(' ')[0] ||
    chunk.match(/background-image:url\(([^)]+)\)/)?.[1] ||
    chunk.match(/(?:https?:)?\/\/res2\.weblium\.site\/res\/[^"'\s)]+/)?.[0];
  console.log(slug, '=>', img?.slice(0, 100));
}
