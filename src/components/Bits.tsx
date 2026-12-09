import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { pageFor, titleOf, descOf } from '../lib/content';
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
      {image && <Photo src={image} alt="" priority sizes="100vw" className="absolute inset-0 h-full w-full object-cover opacity-35" />}
      <div className="absolute inset-0 bg-gradient-to-t from-pine via-pine/70 to-pine/30" />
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
        <p className="text-sm text-muted md:invisible">{t('w.ui.swipe')}</p>
        <div className="hidden gap-2 md:flex">
          <button type="button" onClick={() => go(-1)} aria-label={t('w.ui.prev')} className="grid h-11 w-11 place-items-center rounded-full bg-white ring-1 ring-line hover:bg-pine hover:text-white"><Icon name="left" className="flip" /></button>
          <button type="button" onClick={() => go(1)} aria-label={t('w.ui.next')} className="grid h-11 w-11 place-items-center rounded-full bg-white ring-1 ring-line hover:bg-pine hover:text-white"><Icon name="right" className="flip" /></button>
        </div>
      </div>
    </div>
  );
}

/** Closing band: donate, volunteer, book. */
export function ActBand() {
  const { t, to } = useLang();
  return (
    <section className="wrap py-16 lg:py-24">
      <div className="grid gap-4 md:grid-cols-3">
        {[
          { to: '/donate', icon: 'heart', title: t('donate.title'), text: t('donate.description'), cls: 'bg-clay text-white', btn: 'bg-white text-clay' },
          { to: '/volunteer', icon: 'users', title: t('nav.volunteer'), text: t('pages.volunteer.applicationDesc'), cls: 'bg-meadow text-pine', btn: 'bg-pine text-white' },
          { to: '/booking', icon: 'calendar', title: t('w.ui.book'), text: t('booking.subtitle'), cls: 'bg-sky text-pine', btn: 'bg-pine text-white' },
        ].map((c, i) => (
          <Link key={c.to} to={to(c.to)} className={`lift group flex flex-col rounded-[1.75rem] p-7 ${c.cls}`} data-reveal style={{ ['--d' as string]: `${i * 90}ms` }}>
            <Icon name={c.icon} className="h-8 w-8" />
            <h2 className="mt-5 text-2xl">{c.title}</h2>
            <p className="mt-2 flex-1 opacity-90">{c.text}</p>
            <span className={`mt-6 inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${c.btn}`}>{c.title}<Icon name="arrow" className="flip h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function Initials({ name }: { name: string }) {
  return <span className="grid h-full w-full place-items-center bg-meadow-soft text-3xl text-pine" style={{ fontFamily: 'var(--font-display)' }}>{name.split(' ').map((p) => p[0]).slice(0, 2).join('')}</span>;
}
