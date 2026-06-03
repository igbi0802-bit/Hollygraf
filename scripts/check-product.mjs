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

const home = fs.readFileSync('_site.html', 'utf8');
console.log('home __APP_DATA__:', home.includes('__APP_DATA__'));

// fetch product page from slug
const cat = extractAppData(fs.readFileSync('_category.html', 'utf8'));
const product = cat.products[0];
console.log('product slug:', product.slug);
console.log('category:', cat.category);
