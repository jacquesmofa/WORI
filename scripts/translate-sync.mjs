#!/usr/bin/env node
/**
 * Translation robot: keeps every language file in step with the English master.
 *
 *   src/content/i18n/en.json          English master (what editors change)
 *   src/content/i18n/<code>.json      one file per language in src/content/languages.json
 *   translations/memory.json          what the robot last did, per language and text (short fingerprints only)
 *
 * For every text in English, in every language:
 *   - missing, or the English changed since it was last translated  -> translated again
 *   - a person corrected the translation (in the editor) and the English did not change -> kept as is
 * Texts removed from English are removed from every language.
 *
 * Translation service (free monthly allowances; set ONE as a GitHub secret):
 *   AZURE_TRANSLATOR_KEY (+ AZURE_TRANSLATOR_REGION, e.g. canadacentral)   Microsoft Translator
 *   GOOGLE_TRANSLATE_KEY                                                   Google Cloud Translation
 * Without a key the robot changes nothing and lists what is waiting for translation.
 *
 *   node scripts/translate-sync.mjs            sync all languages
 *   node scripts/translate-sync.mjs --check    only report (exit 1 if something waits)
 *   node scripts/translate-sync.mjs --init     record the current files as approved (first run, no translation)
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dir = resolve(root, 'src/content/i18n');
const args = new Set(process.argv.slice(2));
const read = (p, fallback) => (existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : fallback);

const langs = read(resolve(root, 'src/content/languages.json'), { languages: [] }).languages.map((l) => l.code).filter((c) => c !== 'en');
const en = read(resolve(dir, 'en.json'));
const memPath = resolve(root, 'translations/memory.json');
const memory = read(memPath, {});

// ---- flatten / unflatten nested texts: "home.hero.title" -> "…" (lists keep their index: "about.p.0")
const flat = (o, p = '', out = {}) => {
  if (typeof o === 'string') out[p] = o;
  else if (Array.isArray(o)) o.forEach((v, i) => flat(v, p ? `${p}.${i}` : String(i), out));
  else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) flat(v, p ? `${p}.${k}` : k, out);
  return out;
};
const shape = (master, values, p = '') => {
  if (typeof master === 'string') return values[p] ?? master;
  if (Array.isArray(master)) return master.map((v, i) => shape(v, values, p ? `${p}.${i}` : String(i)));
  if (master && typeof master === 'object') return Object.fromEntries(Object.entries(master).map(([k, v]) => [k, shape(v, values, p ? `${p}.${k}` : k)]));
  return master;
};
const enFlat = flat(en);
const fp = (s) => createHash('sha1').update(s).digest('base64url').slice(0, 10); // fingerprint: tells if a text changed

// Texts that must not be translated: addresses, emails, phone numbers, codes.
const untranslatable = (s) => !/[A-Za-z]{2}/.test(s) || /^(https?:|mailto:|tel:|\/|#)/.test(s) || /^[\w.+-]+@[\w-]+\.[\w.]+$/.test(s);
// Parts inside a sentence that must survive translation untouched: {placeholders}, links, emails, numbers with signs.
const PROTECT = /\{[^}]+\}|https?:\/\/\S+|[\w.+-]+@[\w-]+\.[\w.]+|\b\d[\d\s,.:/–-]*\d\b/g;
const mask = (s) => { const kept = []; const text = s.replace(PROTECT, (m) => { kept.push(m); return `[[${kept.length - 1}]]`; }); return { text, kept }; };
const unmask = (s, kept) => s.replace(/\[\[\s*(\d+)\s*\]\]/g, (_, i) => kept[+i] ?? '');

async function translate(texts, to) {
  const azure = process.env.AZURE_TRANSLATOR_KEY, google = process.env.GOOGLE_TRANSLATE_KEY;
  const out = [];
  for (let i = 0; i < texts.length; i += 50) {
    const batch = texts.slice(i, i + 50).map(mask);
    let res;
    if (azure) {
      const r = await fetch(`https://api.cognitive.microsofttranslator.com/translate?api-version=3.0&from=en&to=${to}&textType=plain`, {
        method: 'POST',
        headers: { 'Ocp-Apim-Subscription-Key': azure, 'Ocp-Apim-Subscription-Region': process.env.AZURE_TRANSLATOR_REGION || 'global', 'Content-Type': 'application/json' },
        body: JSON.stringify(batch.map((b) => ({ Text: b.text }))),
      });
      if (!r.ok) throw new Error(`Microsoft Translator (${to}): ${r.status} ${await r.text()}`);
      res = (await r.json()).map((x) => x.translations[0].text);
    } else {
      const r = await fetch(`https://translation.googleapis.com/language/translate/v2?key=${google}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ q: batch.map((b) => b.text), source: 'en', target: to, format: 'text' }),
      });
      if (!r.ok) throw new Error(`Google Translate (${to}): ${r.status} ${await r.text()}`);
      res = (await r.json()).data.translations.map((x) => x.translatedText);
    }
    res.forEach((t, k) => out.push(unmask(t, batch[k].kept)));
  }
  return out;
}

const hasKey = !!(process.env.AZURE_TRANSLATOR_KEY || process.env.GOOGLE_TRANSLATE_KEY);
let waiting = 0, done = 0, failed = [];
for (const code of langs) {
  const path = resolve(dir, `${code}.json`);
  const cur = flat(read(path, {}));
  const mem = (memory[code] ||= {});
  const values = {};
  const todo = [];
  for (const [key, src] of Object.entries(enFlat)) {
    const have = cur[key];
    const m = mem[key];
    if (args.has('--init')) { if (have !== undefined) { values[key] = have; mem[key] = [fp(src), fp(have)]; } continue; }
    if (untranslatable(src)) { values[key] = src; mem[key] = [fp(src), fp(src)]; continue; }
    const englishChanged = !m || m[0] !== fp(src);
    if (have !== undefined && !englishChanged) { values[key] = have; if (fp(have) !== m[1]) m[2] = 'h'; continue; } // up to date, or corrected by a person (kept)
    todo.push(key);
  }
  for (const key of Object.keys(mem)) if (!(key in enFlat)) delete mem[key];
  waiting += todo.length;
  if (todo.length && hasKey && !args.has('--check')) {
    try {
      const res = await translate(todo.map((k) => enFlat[k]), code);
      todo.forEach((k, i) => { values[k] = res[i]; mem[k] = [fp(enFlat[k]), fp(res[i]), 'm']; });
      done += todo.length;
    } catch (e) { failed.push(`${code}: ${e.message.slice(0, 200)}`); todo.forEach((k) => { if (cur[k] !== undefined) values[k] = cur[k]; }); }
  } else {
    todo.forEach((k) => { if (cur[k] !== undefined) values[k] = cur[k]; }); // keep the old text until it can be translated (English shows if none)
    if (todo.length) console.log(`${code}: ${todo.length} text(s) waiting for translation, e.g. ${todo.slice(0, 3).join(', ')}`);
  }
  if (!args.has('--check')) writeFileSync(path, JSON.stringify(shape(en, values)));
}
if (!args.has('--check')) { mkdirSync(dirname(memPath), { recursive: true }); writeFileSync(memPath, JSON.stringify(memory) + '\n'); }
if (failed.length) console.error('Translation failed for:\n' + failed.join('\n'));
console.log(args.has('--init') ? `Recorded ${langs.length} languages as approved.` : `Translated ${done} text(s); ${waiting - done} waiting${hasKey ? '' : ' (no translation key set)'}.`);
if (args.has('--check') && waiting) process.exit(1);
