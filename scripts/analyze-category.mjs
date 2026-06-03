import fs from 'fs';

function analyze(file) {
  const html = fs.readFileSync(file, 'utf8');
  console.log('\n===', file, 'size', html.length, '===');

  const hrefRe = /href="(\/shop\/[^"#?]+)"/g;
  const paths = new Set();
  let m;
  while ((m = hrefRe.exec(html)) !== null) paths.add(m[1]);
  console.log('shop paths:', [...paths].slice(0, 20));

  const priceRe = /(\d[\d\s]*)\s*грн/gi;
  const prices = [...html.matchAll(priceRe)].map((x) => x[1]);
  console.log('prices sample:', prices.slice(0, 10));

  const imgRe = /(?:https?:)?\/\/res2\.weblium\.site\/res\/[^"'\s)]+/g;
  const imgs = [...new Set(html.match(imgRe) || [])];
  console.log('images:', imgs.length, imgs.slice(0, 5));

  // product cards - look for data attributes
  for (const pattern of ['product', 'shop-item', 'w-product', 'catalog-item', 'price']) {
    const count = (html.match(new RegExp(pattern, 'gi')) || []).length;
    if (count) console.log(pattern, count);
  }

  // JSON in script tags
  const jsonRe = /"products"\s*:\s*\[/;
  console.log('has products json:', jsonRe.test(html));

  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  console.log('title:', titleMatch?.[1]);
}

analyze('_category.html');
analyze('_promo.html');

// extract embedded JSON blocks
const html = fs.readFileSync('_category.html', 'utf8');
const scriptBlocks = html.match(/<script[^>]*>([\s\S]*?)<\/script>/gi) || [];
for (const block of scriptBlocks) {
  if (block.includes('shop') || block.includes('product') || block.includes('price')) {
    console.log('\nSCRIPT SNIPPET:', block.slice(0, 500));
  }
}
