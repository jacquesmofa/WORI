#!/usr/bin/env node
/**
 * GitHub Pages has no server redirects (.htaccess / _redirects are ignored there), so the old
 * WordPress addresses would give "page not found". This writes a tiny page at each old address
 * that sends the visitor (and Google, via the canonical link) to the new page.
 *   node scripts/pages-redirects.mjs <dist folder> <base path, e.g. /WORI or "">
 * Wildcard lines (/wadi_gallery/*) are handled by the 404 page's fallback below.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(process.argv[2] || 'dist');
const base = (process.argv[3] || '').replace(/\/+$/, '');
const site = (process.env.SITE_URL || 'https://wadikajaorganization.org').replace(/\/+$/, '');

const lines = readFileSync(resolve(root, 'public/_redirects'), 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
const exact = new Map(), wild = [];
for (const l of lines) {
  const [from, to] = l.split(/\s+/);
  if (!from || !to) continue;
  if (from.includes('*')) wild.push([from.replace(/\*$/, ''), to]);
  else exact.set(from.replace(/\/+$/, '') || '/', to);
}
const page = (to) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Moved</title>
<link rel="canonical" href="${site}${to}"><meta http-equiv="refresh" content="0; url=${base}${to}">
<script>location.replace(${JSON.stringify(base + to)} + location.hash)</script></head>
<body><p>This page has moved: <a href="${base}${to}">${site}${to}</a></p></body></html>\n`;

let n = 0;
for (const [from, to] of exact) {
  if (from === '/') continue;
  const file = resolve(out, from.slice(1) + '.html'), index = resolve(out, from.slice(1), 'index.html'); // "/old" and "/old/"
  if (existsSync(file) || existsSync(index)) continue; // never overwrite a real page
  mkdirSync(dirname(index), { recursive: true });
  writeFileSync(file, page(to));
  writeFileSync(index, page(to));
  n++;
}
// Wildcards: the 404 page checks the address before showing "not found".
const f404 = resolve(out, '404.html');
const rules = JSON.stringify(wild);
const script = `<script>(function(){var p=location.pathname,b=${JSON.stringify(base)};if(b&&p.indexOf(b)===0)p=p.slice(b.length);var r=${rules};for(var i=0;i<r.length;i++)if(p.indexOf(r[i][0])===0){location.replace(b+r[i][1]);return}})()</script>`;
writeFileSync(f404, readFileSync(f404, 'utf8').replace('<head>', '<head>' + script));
console.log(`GitHub Pages: ${n} old addresses redirect to the new pages, ${wild.length} wildcard rules in 404.html.`);
