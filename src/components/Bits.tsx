import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { pageFor, titleOf, descOf, site } from '../lib/content';
import Photo from './Photo';
import Icon from './Icon';
import { Hills } from './Chrome';

export function useReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.documentElement.classList.add('js');
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)'));
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [pathname]);
}

/** Language, direction, title and description follow every page change. */
export function HeadSync() {
  const { lang, dir, base, t, info } = useLang();
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const p = pageFor(base);
    document.documentElement.lang = info.locale;
    document.documentElement.dir = dir;
    document.title = titleOf(t, p);
    document.querySelector('meta[name="description"]')?.setAttribute('content', descOf(t, p));
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, lang]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

export function PageHero({ kicker, title, lead, image, crumbs, children }: { kicker?: string; title: string; lead?: string; image?: string; crumbs?: { to: string; label: string }[]; children?: React.ReactNode }) {
  const { t, to } = useLang();
  return (
    <section className="on-dark relative overflow-hidden bg-pine text-white">
      {image && <Photo src={image} alt="" priority sizes="(orientation: portrait) 150vh, 100vw" className="absolute inset-0 h-full w-full object-cover" />}
      {image && <div className="hero-shade absolute inset-0" />}
      {image && <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-pine/70 to-transparent" />}
      <div className="wrap relative pb-6 pt-10 lg:pt-14">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-white/65">
            <Link to={to('/')} className="hover:text-white">{t('nav.home')}</Link>
            {crumbs.map((c) => <span key={c.to} className="flex items-center gap-2"><Icon name="right" className="flip h-3.5 w-3.5" /><Link to={c.to} className="hover:text-white">{c.label}</Link></span>)}
          </nav>
        )}
        {kicker && <p className="kicker">{kicker}</p>}
        <h1 className="mt-4 max-w-4xl text-4xl sm:text-5xl lg:text-6xl">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl text-lg text-white/80">{lead}</p>}
        {children}
      </div>
      <Hills tone="paper" className="relative mt-6" />
    </section>
  );
}

export function SwipeRow({ children, label, itemWidth = 'min(78vw, 20rem)' }: { children: React.ReactNode; label: string; itemWidth?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { t, isRtl } = useLang();
  const go = (d: number) => ref.current?.scrollBy({ left: (isRtl ? -d : d) * ref.current.clientWidth * 0.8, behavior: 'smooth' });
  useEffect(() => {
    const el = ref.current; if (!el) return;
    let down = false, x = 0, left = 0, moved = false;
    const d = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; down = true; moved = false; x = e.clientX; left = el.scrollLeft; el.style.scrollSnapType = 'none'; };
    const m = (e: PointerEvent) => { if (!down) return; const dx = e.clientX - x; if (Math.abs(dx) > 4) moved = true; el.scrollLeft = left - dx; };
    const u = () => { if (down) { down = false; el.style.scrollSnapType = ''; } };
    const c = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
    el.addEventListener('pointerdown', d); window.addEventListener('pointermove', m); window.addEventListener('pointerup', u); el.addEventListener('click', c, true);
    return () => { el.removeEventListener('pointerdown', d); window.removeEventListener('pointermove', m); window.removeEventListener('pointerup', u); el.removeEventListener('click', c, true); };
  }, []);
  return (
    <div>
      <div ref={ref} className="snap-row cursor-grab active:cursor-grabbing" style={{ gridAutoColumns: itemWidth }} role="region" aria-label={label} tabIndex={0}>{children}</div>
      <div className="mt-5 flex items-center justify-between">
        <p className="text-sm text-muted md:invisible">{t('ui.swipe')}</p>
        <div className="hidden gap-2 md:flex">
          <button type="button" onClick={() => go(-1)} aria-label={t('ui.prev')} className="grid h-11 w-11 place-items-center rounded-full bg-white ring-1 ring-line hover:bg-pine hover:text-white"><Icon name="left" className="flip" /></button>
          <button type="button" onClick={() => go(1)} aria-label={t('ui.next')} className="grid h-11 w-11 place-items-center rounded-full bg-white ring-1 ring-line hover:bg-pine hover:text-white"><Icon name="right" className="flip" /></button>
        </div>
      </div>
    </div>
  );
}

/** Closing band: book, volunteer, donate. */
export function ActBand() {
  const { t, to } = useLang();
  const cards = [
    { href: site.booking, icon: 'calendar', title: t('home.consultTitle'), text: t('home.consultText'), btn: t('ui.book'), cls: 'bg-sky text-pine', b: 'bg-pine text-white' },
    { to: '/volunteer', icon: 'users', title: t('home.volunteerTitle'), text: t('home.volunteerText'), btn: t('nav.volunteer'), cls: 'bg-meadow text-pine', b: 'bg-pine text-white' },
    { to: '/donate', icon: 'heart', title: t('home.donateTitle'), text: t('home.donateText'), btn: t('nav.donate'), cls: 'bg-clay text-white', b: 'bg-white text-clay' },
  ];
  return (
    <section className="wrap py-16 lg:py-24">
      <div className="grid gap-4 md:grid-cols-3">
        {cards.map((c, i) => {
          const inner = (<>
            <Icon name={c.icon} className="h-8 w-8" />
            <h2 className="mt-5 text-2xl">{c.title}</h2>
            <p className="mt-2 flex-1 opacity-90">{c.text}</p>
            <span className={`mt-6 inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${c.b}`}>{c.btn}<Icon name={c.href ? 'arrowUp' : 'arrow'} className="flip h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
          </>);
          const cls = `lift group flex flex-col rounded-[1.75rem] p-7 ${c.cls}`;
          return c.href
            ? <a key={i} href={c.href} target="_blank" rel="noopener" className={cls} data-reveal style={{ ['--d' as string]: `${i * 90}ms` }}>{inner}</a>
            : <Link key={i} to={to(c.to!)} className={cls} data-reveal style={{ ['--d' as string]: `${i * 90}ms` }}>{inner}</Link>;
        })}
      </div>
    </section>
  );
}

/** "Interested in this program?" phone + online booking. */
export function ContactStrip() {
  const { t } = useLang();
  return (
    <div className="mt-12 rounded-[1.75rem] bg-pine p-7 text-white on-dark">
      <p className="text-lg font-bold">{t('ui.contactProgram')}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a href={`tel:${site.phones[1].tel}`} className="btn btn-meadow"><Icon name="phone" className="h-4 w-4" />{t('ui.phone')}: <span dir="ltr">{site.phones[1].display}</span></a>
        <a href={site.booking} target="_blank" rel="noopener" className="btn btn-line text-white"><Icon name="calendar" className="h-4 w-4" />{t('ui.bookOnline')}</a>
      </div>
    </div>
  );
}

export function Initials({ name }: { name: string }) {
  return <span className="grid h-full w-full place-items-center bg-meadow-soft text-3xl text-pine" style={{ fontFamily: 'var(--font-display)' }}>{name.split(' ').map((p) => p[0]).slice(0, 2).join('')}</span>;
}

export const GROUP_TONE: Record<string, string> = { settle: 'bg-sky-soft text-pine', learn: 'bg-meadow-soft text-pine', work: 'bg-sand text-pine', care: 'bg-[#f6e3d9] text-pine' };

/** A program card: its own photo when WORI has one, otherwise a colour tile with the program's icon. */
export function ProgramCard({ p }: { p: { id: string; group: string; icon: string; photos: string[] } }) {
  const { t, to } = useLang();
  return (
    <Link to={to(`/services/${p.id}`)} className="group lift flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-paper ring-1 ring-line">
      <div className="relative overflow-hidden">
        {p.photos[0]
          ? <Photo src={p.photos[0]} alt="" sizes="300px" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          : <div className={`grid aspect-[4/3] w-full place-items-center ${GROUP_TONE[p.group]}`}><Icon name={p.icon} className="h-16 w-16 opacity-80 transition-transform duration-700 group-hover:scale-110" /></div>}
        <span className="absolute start-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/95 text-pine shadow"><Icon name={p.icon} className="h-5 w-5" /></span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-lg font-bold leading-snug">{t(`programs.list.${p.id}.name`)}</p>
        <p className="mt-2 flex-1 text-sm text-muted">{t(`programs.list.${p.id}.short`)}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-sky">{t('ui.learnMore')}<Icon name="arrow" className="flip h-4 w-4" /></span>
      </div>
    </Link>
  );
}
