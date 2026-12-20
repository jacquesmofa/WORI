/**
 * Annual reports: makes the cover picture and counts the pages of every report PDF that has no cover yet.
 * Runs in the website robot after someone adds or replaces a report in the editor.
 * Needs: pdftoppm + pdfinfo (poppler-utils) and sharp.
 */
import { readFileSync, writeFileSync, existsSync, unlinkSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { basename } from 'node:path';
import sharp from 'sharp';

const SITE = 'src/content/site.json';
const data = JSON.parse(readFileSync(SITE, 'utf8'));
const list = data.reports?.list ?? [];
let changed = 0;
for (const r of list) {
  const pdf = `public${r.pdf}`;
  if (!r.pdf || !existsSync(pdf)) { console.log(`Missing PDF for ${r.id}: ${r.pdf}`); continue; }
  const pagesOf = () => Number(execFileSync('pdfinfo', [pdf]).toString().match(/^Pages:\s+(\d+)/m)?.[1]) || undefined;
  if (r.cover && existsSync(`public${r.cover}`)) { // a cover chosen by hand stays
    if (!r.pages && pagesOf()) { r.pages = pagesOf(); changed++; }
    continue;
  }
  const name = basename(r.pdf, '.pdf');
  const tmp = `/tmp/${name}`;
  execFileSync('pdftoppm', ['-f', '1', '-l', '1', '-singlefile', '-png', '-r', '110', pdf, tmp]);
  const cover = `/media/reports/cover-${name}.webp`;
  await sharp(`${tmp}.png`).resize({ width: 680, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`public${cover}`);
  unlinkSync(`${tmp}.png`);
  const pages = pagesOf();
  Object.assign(r, { cover, ...(pages ? { pages } : {}) });
  changed++;
  console.log(`Cover made for ${r.id} (${pages ?? '?'} pages)`);
}
if (changed) writeFileSync(SITE, JSON.stringify(data, null, 1) + '\n');
else console.log('All reports have their cover.');
