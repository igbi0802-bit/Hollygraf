import fs from 'fs';

const html = fs.readFileSync('_site.html', 'utf8');

const hrefRe = /href="(\/[^"#?]+)"/g;
const paths = new Set();
let m;
while ((m = hrefRe.exec(html)) !== null) paths.add(m[1]);

console.log('PATHS:');
[...paths].sort().forEach((p) => console.log(p));

const imgRe = /(?:https?:)?\/\/res2\.weblium\.site\/res\/[^"'\s)]+/g;
const imgs = [...new Set(html.match(imgRe) || [])];
console.log('\nIMAGES:', imgs.length);
