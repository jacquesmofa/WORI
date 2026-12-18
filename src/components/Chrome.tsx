import { withBase } from '../lib/base';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { LANGS, useLang, useSwitchLang, type Lang } from '../lib/i18n';
import { programs, site } from '../lib/content';
import Icon from './Icon';

/** The language sheet: all the languages, each in its own script, always one tap away. */
export function LangSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { lang, t, info } = useLang();
  const go = useSwitchLang();
  const first = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    first.current?.focus();
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', k);
    document.documentElement.classList.add('overflow-hidden');
    return () => { document.removeEventListener('keydown', k); document.documentElement.classList.remove('overflow-hidden'); };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div role="dialog" aria-modal="true" aria-label={t('ui.chooseLanguage')} className="fixed inset-0 z-[90] grid place-items-end bg-pine/60 backdrop-blur-sm sm:place-items-center" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="w-full max-w-3xl rounded-t-[2rem] bg-paper p-5 shadow-2xl sm:rounded-[2rem] sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl sm:text-3xl">{t('ui.chooseLanguage')}</h2>
          <button type="button" onClick={onClose} className="grid h-11 w-11 place-items-center rounded-full bg-sand"><Icon name="close" /><span className="sr-only">{t('ui.close')}</span></button>
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {LANGS.map((l, i) => (
            <li key={l.code}>
              <button ref={i === 0 ? first : undefined} type="button" lang={l.code} dir={l.dir} aria-current={l.code === lang ? 'true' : undefined}
                onClick={async () => { await go(l.code as Lang); onClose(); }}
                className={`flex w-full flex-col items-start rounded-2xl px-4 py-3 text-start transition-colors ${l.code === lang ? 'bg-pine text-white' : 'bg-white ring-1 ring-line hover:ring-pine'}`}>
                <span className="text-lg font-bold">{l.name}</span>
                <span className={`text-sm ${l.code === lang ? 'text-meadow' : 'text-muted'}`}>{l.welcome}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-muted">{t('ui.languagesNote', { count: new Intl.NumberFormat(info.locale).format(LANGS.length) })}</p>
      </div>
    </div>
  );
}

export function LangButton({ dark = false, onOpen }: { dark?: boolean; onOpen: () => void }) {
  const { info, t } = useLang();
  return (
    <button type="button" onClick={onOpen} aria-haspopup="dialog" aria-label={`${t('ui.language')}: ${info.name}`}
      className={`flex h-11 items-center gap-2 rounded-full px-3.5 text-sm font-bold transition-colors ${dark ? 'bg-white/10 text-white ring-1 ring-white/25 hover:bg-white/20' : 'bg-white ring-1 ring-line hover:ring-pine'}`}>
      <Icon name="globe" className="h-5 w-5 text-sky" />
      <span>{info.name}</span>
      <span aria-hidden className={`rounded-full px-1.5 py-0.5 text-[.65rem] font-bold ${dark ? 'bg-meadow text-pine' : 'bg-pine text-meadow'}`}>{LANGS.length}</span>
    </button>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return <img src={withBase(light ? '/media/brand/wori-logo-light.webp' : '/media/brand/wori-logo.webp')} alt="WORI" width={498} height={278} className="h-11 w-auto lg:h-12" />;
}

function Drop({ label, items, active }: { label: string; items: { to: string; label: string }[]; active: boolean }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className={`flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-[.95rem] font-semibold ${active ? 'text-sky' : 'hover:text-sky'}`}>
        {label}<Icon name="down" className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`absolute start-0 top-full pt-2 transition-all ${open ? 'visible opacity-100' : 'invisible -translate-y-1 opacity-0'}`}>
        <ul className={`${items.length > 9 ? 'grid w-[38rem] grid-cols-2' : 'w-80'} rounded-2xl bg-white p-2 shadow-[0_24px_60px_-24px_rgb(15_42_34/.4)] ring-1 ring-line`}>
          {items.map((i) => <li key={i.to}><NavLink to={i.to} end className={({ isActive }) => `block rounded-xl px-3.5 py-2.5 text-[.93rem] ${isActive ? 'bg-meadow-soft font-semibold' : 'hover:bg-paper'}`}>{i.label}</NavLink></li>)}
        </ul>
      </div>
    </div>
  );
}

export function Header() {
  const { t, to, base, lang } = useLang();
  const [menu, setMenu] = useState(false);
  const [sheet, setSheet] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => { document.documentElement.classList.toggle('overflow-hidden', menu); }, [menu]);
  // First visit with a browser in one of our languages: show the language sheet once.
  useEffect(() => {
    try {
      if (lang !== 'en' || localStorage.getItem('wori-lang')) return;
      const nav = (navigator.language || '').slice(0, 2);
      if (nav !== 'en' && LANGS.some((l) => l.code === nav)) setSheet(true);
      localStorage.setItem('wori-lang', 'seen');
    } catch { /* */ }
  }, [lang]);

  const about = [
    ['/about', 'nav.aboutWori'], ['/about/mission', 'nav.mission'], ['/about/executive-director', 'nav.ed'], ['/about/board', 'nav.board'],
    ['/about/team', 'nav.team'], ['/about/annual-reports', 'nav.reports'], ['/about/awards', 'nav.awards'], ['/about/funders', 'nav.funders'], ['/about/partners', 'nav.partners'],
  ].map(([p, k]) => ({ to: to(p), label: t(k) }));
  const progs = [{ to: to('/services'), label: t('ui.allPrograms') }, ...programs.map((s) => ({ to: to(`/services/${s.id}`), label: t(`programs.list.${s.id}.name`) }))];
  const simple = [
    { to: to('/events'), label: t('nav.events') }, { to: to('/news'), label: t('nav.news') },
    { to: to('/volunteer'), label: t('nav.volunteer') }, { to: to('/contact'), label: t('nav.contact') },
  ];
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-meadow focus:px-4 focus:py-2">{t('ui.skip')}</a>
      <div className="on-dark bg-pine text-[.82rem] text-white/85">
        <div className="wrap flex h-10 items-center justify-between gap-4">
          <Link to={to('/help')} className="flex items-center gap-2 font-semibold text-white hover:text-meadow">
            <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-clay opacity-60 motion-reduce:hidden" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-clay" /></span>
            {t('ui.getHelp')}
          </Link>
          <div className="flex items-center gap-5">
            {site.phones.map((ph, i) => <a key={ph.tel} href={`tel:${ph.tel}`} className={`${i ? 'hidden md:flex' : 'flex'} items-center gap-1.5 hover:text-white`} dir="ltr"><Icon name="phone" className="h-4 w-4 text-meadow" />{ph.display}</a>)}
            <a href={site.booking} target="_blank" rel="noopener" className="hidden items-center gap-1.5 font-semibold text-white hover:text-meadow lg:flex"><Icon name="calendar" className="h-4 w-4 text-meadow" />{t('ui.book')}</a>
          </div>
        </div>
      </div>
      <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">
        <div className="wrap flex h-[4.5rem] items-center gap-3 lg:h-20">
          <Link to={to('/')} aria-label="WORI" className="me-auto shrink-0"><Logo /></Link>
          <nav aria-label="WORI" className="hidden items-center gap-0.5 xl:flex">
            <Drop label={t('nav.about')} items={about} active={base.startsWith('/about')} />
            <Drop label={t('nav.programs')} items={progs} active={base.startsWith('/services')} />
            {simple.map((s) => <NavLink key={s.to} to={s.to} className={({ isActive }) => `whitespace-nowrap rounded-full px-3 py-2 text-[.95rem] font-semibold ${isActive ? 'text-sky' : 'hover:text-sky'}`}>{s.label}</NavLink>)}
          </nav>
          <LangButton onOpen={() => setSheet(true)} />
          <Link to={to('/donate')} className="btn btn-clay hidden !py-3 text-sm sm:inline-flex"><Icon name="heart" className="h-4 w-4" />{t('nav.donate')}</Link>
          <button type="button" onClick={() => setMenu(true)} aria-expanded={menu} className="grid h-11 w-11 place-items-center rounded-full bg-pine text-white xl:hidden"><Icon name="menu" /><span className="sr-only">{t('ui.menu')}</span></button>
        </div>
      </header>

      <div role="dialog" aria-modal="true" aria-label={t('ui.menu')} hidden={!menu} className="on-dark fixed inset-0 z-[70] overflow-y-auto bg-pine text-white xl:hidden">
        <div className="wrap flex h-[4.5rem] items-center justify-between">
          <Logo light />
          <button type="button" onClick={() => setMenu(false)} className="grid h-11 w-11 place-items-center rounded-full bg-white/10"><Icon name="close" /><span className="sr-only">{t('ui.close')}</span></button>
        </div>
        <div className="wrap pb-16">
          <div className="flex items-center justify-between rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
            <span className="text-sm text-white/70">{t('ui.language')}</span><LangButton dark onOpen={() => setSheet(true)} />
          </div>
          <ul className="mt-6 space-y-1 text-xl">
            {[{ to: to('/'), label: t('nav.home') }, ...simple].map((l) => <li key={l.to}><NavLink to={l.to} end className={({ isActive }) => `block py-2 ${isActive ? 'text-meadow' : ''}`}>{l.label}</NavLink></li>)}
          </ul>
          <p className="kicker mt-8">{t('nav.about')}</p>
          <ul className="mt-3 grid gap-2 text-white/85 sm:grid-cols-2">{about.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul>
          <p className="kicker mt-8">{t('nav.programs')}</p>
          <ul className="mt-3 grid gap-2 text-white/85 sm:grid-cols-2">{progs.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={to('/donate')} className="btn btn-clay"><Icon name="heart" className="h-4 w-4" />{t('nav.donate')}</Link>
            <a href={site.booking} target="_blank" rel="noopener" className="btn btn-meadow"><Icon name="calendar" className="h-4 w-4" />{t('ui.book')}</a>
            <Link to={to('/help')} className="btn btn-line text-white">{t('ui.getHelp')}</Link>
          </div>
        </div>
      </div>
      <LangSheet open={sheet} onClose={() => setSheet(false)} />
    </>
  );
}

export function Footer() {
  const { t, to } = useLang();
  const go = useSwitchLang();
  return (
    <footer className="on-dark bg-pine text-white">
      <Hills tone="dark" flip />
      <div className="wrap py-14">
        <div className="border-b border-white/10 pb-10">
          <p className="kicker">{t('ui.chooseLanguage')}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {LANGS.map((l) => <li key={l.code}><button type="button" lang={l.code} onClick={() => go(l.code as Lang)} className="rounded-full bg-white/5 px-3.5 py-1.5 text-sm ring-1 ring-white/15 hover:bg-meadow hover:text-pine">{l.name}</button></li>)}
          </ul>
        </div>
        <div className="grid gap-10 pt-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-5 max-w-sm text-white/75">{t('footer.about')}</p>
            <p className="mt-4 text-sm text-white/60">{t('ui.charity')} <span dir="ltr">{site.charity}</span></p>
            <p className="kicker mt-6">{t('ui.followUs')}</p>
            <ul className="mt-3 flex flex-wrap gap-2">{site.socials.map((s) => <li key={s.name}><a href={s.url} target="_blank" rel="noopener" aria-label={s.name} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-meadow hover:text-pine"><Icon name={s.name} className="h-4 w-4" /></a></li>)}</ul>
          </div>
          <div className="lg:col-span-2">
            <h2 className="kicker">{t('footer.org')}</h2>
            <ul className="mt-4 space-y-2 text-white/80">
              {[['/about', 'nav.aboutWori'], ['/about/mission', 'nav.mission'], ['/about/board', 'nav.board'], ['/about/team', 'nav.team'], ['/about/annual-reports', 'nav.reports'], ['/about/awards', 'nav.awards'], ['/about/funders', 'nav.funders'], ['/about/partners', 'nav.partners'], ['/events', 'nav.events'], ['/news', 'nav.news']].map(([p, k]) => <li key={p}><Link to={to(p)} className="hover:text-meadow">{t(k)}</Link></li>)}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <h2 className="kicker">{t('footer.programs')}</h2>
            <ul className="mt-4 grid gap-2 text-white/80">{programs.map((s) => <li key={s.id}><Link to={to(`/services/${s.id}`)} className="hover:text-meadow">{t(`programs.list.${s.id}.name`)}</Link></li>)}</ul>
          </div>
          <div className="lg:col-span-3">
            <h2 className="kicker">{t('nav.contact')}</h2>
            <address className="mt-4 space-y-4 not-italic text-white/80">
              {site.offices.map((o) => (
                <p key={o.id} className="flex gap-3"><Icon name="pin" className="mt-1 h-5 w-5 shrink-0 text-meadow" /><span><span className="block font-semibold text-white">{t(`contact.${o.id}`)}</span><span dir="ltr" className="block text-start">{o.street}<br />{o.city}, {o.region} {o.postal}</span></span></p>
              ))}
              {site.phones.map((p) => <p key={p.tel}><a href={`tel:${p.tel}`} className="flex gap-3 hover:text-white"><Icon name="phone" className="h-5 w-5 text-meadow" /><span dir="ltr">{p.display}</span></a></p>)}
              <p><a href={`mailto:${site.email}`} className="flex gap-3 break-all hover:text-white"><Icon name="mail" className="h-5 w-5 shrink-0 text-meadow" />{site.email}</a></p>
            </address>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-wrap justify-between gap-3 py-6 text-sm text-white/60">
          <p>© {new Date().getFullYear()} {site.name}. {t('footer.rights')}</p>
          <p className="flex flex-wrap gap-4"><Link to={to('/privacy')} className="hover:text-white">{t('nav.privacy')}</Link><Link to={to('/terms')} className="hover:text-white">{t('nav.terms')}</Link><Link to={to('/accessibility')} className="hover:text-white">{t('nav.accessibility')}</Link><Link to={to('/help')} className="hover:text-white">{t('nav.help')}</Link></p>
        </div>
      </div>
    </footer>
  );
}

/** Rolling hills from the logo: the transition between sections (signature). */
export function Hills({ tone = 'light', flip = false, className = '' }: { tone?: 'light' | 'dark' | 'paper'; flip?: boolean; className?: string }) {
  const back = tone === 'dark' ? '#173a2f' : '#cfe7b5';
  const front = tone === 'dark' ? '#0f2a22' : tone === 'paper' ? '#f7f3ea' : '#7cbc43';
  return (
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden className={`block h-[70px] w-full sm:h-[110px] ${flip ? '' : ''} ${className}`} style={{ background: flip ? 'var(--color-paper)' : 'transparent' }}>
      <path className="hill-drift" d="M0 70 C 180 20 360 20 520 55 C 700 95 860 30 1040 40 C 1220 50 1330 85 1440 60 L1440 120 L0 120Z" fill={back} />
      <path d="M0 95 C 220 60 380 70 560 88 C 760 108 940 62 1140 70 C 1280 76 1380 96 1440 92 L1440 120 L0 120Z" fill="#2aa3dc" opacity=".9" />
      <path d="M0 102 C 240 74 420 84 600 98 C 800 114 980 76 1160 84 C 1300 90 1390 104 1440 102 L1440 120 L0 120Z" fill={front} />
    </svg>
  );
}
