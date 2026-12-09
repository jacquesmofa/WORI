/**
 * 12 languages, one address scheme: English at /services, every other language under its code (/fr/services, /ar/services...).
 * Texts live in src/content/i18n/<code>.json. English is always loaded; another language is loaded
 * the first time it is needed (in the browser) so visitors only download their own language.
 */
import { createContext, useContext, useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import en from '../content/i18n/en.json';

export const LANGS = [
  { code: 'en', name: 'English', dir: 'ltr', welcome: 'Welcome', locale: 'en-CA' },
  { code: 'fr', name: 'Français', dir: 'ltr', welcome: 'Bienvenue', locale: 'fr-CA' },
  { code: 'ar', name: 'العربية', dir: 'rtl', welcome: 'أهلاً وسهلاً', locale: 'ar' },
  { code: 'fa', name: 'فارسی', dir: 'rtl', welcome: 'خوش آمدید', locale: 'fa' },
  { code: 'ur', name: 'اردو', dir: 'rtl', welcome: 'خوش آمدید', locale: 'ur' },
  { code: 'he', name: 'עברית', dir: 'rtl', welcome: 'ברוכים הבאים', locale: 'he' },
  { code: 'am', name: 'አማርኛ', dir: 'ltr', welcome: 'እንኳን ደህና መጡ', locale: 'am' },
  { code: 'ti', name: 'ትግርኛ', dir: 'ltr', welcome: 'እንቋዕ ብደሓን መጻእኩም', locale: 'ti' },
  { code: 'so', name: 'Soomaali', dir: 'ltr', welcome: 'Soo dhawoow', locale: 'so' },
  { code: 'sw', name: 'Kiswahili', dir: 'ltr', welcome: 'Karibu', locale: 'sw' },
  { code: 'om', name: 'Afaan Oromoo', dir: 'ltr', welcome: 'Baga nagaan dhuftan', locale: 'om' },
  { code: 'ha', name: 'Hausa', dir: 'ltr', welcome: 'Barka da zuwa', locale: 'ha' },
] as const;
export type Lang = (typeof LANGS)[number]['code'];
export const CODES = LANGS.map((l) => l.code) as Lang[];
export const langInfo = (c: Lang) => LANGS.find((l) => l.code === c)!;

type Dict = Record<string, unknown>;
const loaders = import.meta.glob<{ default: Dict }>('../content/i18n/*.json');
const cache: Partial<Record<Lang, Dict>> = { en: en as Dict };

export async function loadLang(l: Lang): Promise<void> {
  if (cache[l]) return;
  const mod = await loaders[`../content/i18n/${l}.json`]();
  cache[l] = mod.default;
}
/** Build time: make every language available synchronously. */
export function preloadAll(all: Partial<Record<Lang, Dict>>) { Object.assign(cache, all); }

export const langOf = (pathname: string): Lang => {
  const seg = pathname.split('/')[1] as Lang;
  return seg && seg !== 'en' && CODES.includes(seg) ? seg : 'en';
};
export const basePath = (pathname: string): string => {
  const p = pathname.replace(/\/+$/, '') || '/';
  const l = langOf(p);
  if (l === 'en') return p;
  const rest = p.slice(l.length + 1);
  return rest || '/';
};
export const localize = (path: string, l: Lang) => (l === 'en' ? path : path === '/' ? `/${l}` : `/${l}${path}`);

const get = (d: Dict | undefined, key: string): unknown => key.split('.').reduce<unknown>((o, k) => (o && typeof o === 'object' ? (o as Dict)[k] : undefined), d);

const Ctx = createContext(0);
export function I18nProvider({ children }: { children: ReactNode }) {
  const [v] = useState(0);
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}

export function useLang() {
  useContext(Ctx);
  const { pathname } = useLocation();
  const lang = langOf(pathname);
  const info = langInfo(lang);
  const dict = cache[lang];
  /** Text for a key, falling back to English when a translation is missing. */
  const t = (key: string, vars?: Record<string, string | number>): string => {
    let s = get(dict, key);
    if (typeof s !== 'string' || !s) s = get(cache.en, key);
    let out = typeof s === 'string' ? s : '';
    if (vars) for (const [k, val] of Object.entries(vars)) out = out.replace(`{${k}}`, String(val));
    return out;
  };
  /** Any value (list, object) for a key, falling back to English. */
  const tv = <T,>(key: string): T => (get(dict, key) ?? get(cache.en, key)) as T;
  return { lang, dir: info.dir, info, t, tv, to: (p: string) => localize(p, lang), base: basePath(pathname), isRtl: info.dir === 'rtl' };
}

/** Go to the same page in another language (loads its texts first, so the switch is seamless). */
export function useSwitchLang() {
  const navigate = useNavigate();
  const { base } = useLang();
  const { search, hash } = useLocation();
  return async (l: Lang) => {
    try { localStorage.setItem('wori-lang', l); } catch { /* private mode */ }
    await loadLang(l);
    navigate(localize(base, l) + search + hash);
  };
}
