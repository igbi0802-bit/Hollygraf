import fs from 'fs';

const html = fs.readFileSync('_category.html', 'utf8');
const marker = 'window.__APP_DATA__ = ';
const start = html.indexOf(marker);
const jsonStart = start + marker.length;
let depth = 0;
let inString = false;
let escape = false;
let end = jsonStart;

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
    if (depth === 0) {
      end = i + 1;
      break;
    }
  }
}

const data = JSON.parse(html.slice(jsonStart, end));
console.log('keys:', Object.keys(data));
console.log('products_total:', data.products_total);
console.log('first product keys:', Object.keys(data.products[0]));
console.log(JSON.stringify(data.products[0], null, 2));
