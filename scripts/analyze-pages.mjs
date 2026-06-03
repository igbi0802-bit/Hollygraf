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

for (const file of ['_product.html', '_dealer.html']) {
  const html = fs.readFileSync(file, 'utf8');
  const data = extractAppData(html);
  console.log('\n===', file, '===');
  console.log('has data:', !!data);
  if (data) console.log('keys:', Object.keys(data));
  if (data?.product) {
    console.log('product name:', data.product.name);
    console.log('variants:', data.product.variants?.length);
    console.log('images:', data.product.images?.length || data.product.preview?.image_url);
  }
  if (data?.category) console.log('category:', data.category.name, data.category.slug);
}

// homepage category images from HTML
const home = fs.readFileSync('_site.html', 'utf8');
const catLinks = [...home.matchAll(/href="(\/shop\/cat\/[^"]+)"[\s\S]{0,2000}?image_url":"([^"]+)"/g)];
console.log('\nhome category images found:', catLinks.length);

// alternative: find category tiles with background-image or img src near shop links
const tileRe = /href="(\/shop\/cat\/[^"]+)"[\s\S]{0,3000}?(?:srcset="([^"]+)"|image_url":"([^"]+)")/g;
let count = 0;
while (tileRe.exec(home) && count++ < 5) {}

// simpler: all shop/cat links with nearby weblium images
const blocks = home.split('/shop/cat/');
console.log('category blocks on home:', blocks.length - 1);
