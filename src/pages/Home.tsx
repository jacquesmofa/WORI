import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LANGS, useLang, useSwitchLang, type Lang } from '../lib/i18n';
import { site, services, albums, stories, report, partners, num } from '../lib/content';
import Photo from '../components/Photo';
import Icon from '../components/Icon';
import Lightbox from '../components/Lightbox';
import { Hills } from '../components/Chrome';
import { ActBand, SwipeRow } from '../components/Bits';

export default function Home() {
  const { t, to, lang, info } = useLang();
  const go = useSwitchLang();
  // The welcome word cycles through the 12 languages (starts with the visitor's own)
  const [w, setW] = useState(LANGS.findIndex((l) => l.code === lang));
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setW((i) => (i + 1) % LANGS.length), 2200);
    return () => clearInterval(id);
  }, []);
  const word = LANGS[w];
  const [view, setView] = useState<number | null>(null);
  const strip = albums.flatMap((a) => a.photos.slice(0, 2)).slice(0, 12);
  const shots = strip.map((src) => ({ src, alt: t(albums.find((a) => a.photos.includes(src))!.labelKey.replace(/^/, 'w.')) }));
  const settle = services.filter((s) => s.group === 'settlement');
  const well = services.filter((s) => s.group === 'wellbeing');

  return (
    <>
      {/* HERO */}
      <section className="on-dark relative overflow-hidden bg-pine text-white">
        <Photo src={site.heroPhotos[0]} alt="" priority sizes="100vw" className="absolute inset-0 h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-b from-pine/40 via-pine/60 to-pine" />
        <div className="wrap relative pb-10 pt-14 lg:pt-24">
          <p className="kicker">{t('hero.badge')}</p>
          <p className="mt-8 h-[1.3em] text-3xl text-meadow sm:text-5xl" aria-live="off" lang={word.code} dir={word.dir} style={{ fontFamily: word.dir === 'rtl' || ['am', 'ti'].includes(word.code) ? undefined : 'var(--font-display)' }}>
            <span key={w} className="word-in inline-block">{word.welcome}</span>
          </p>
          <h1 className="mt-3 max-w-4xl text-[2.6rem] sm:text-6xl lg:text-7xl">{t('hero.title')}</h1>
          <p className="mt-6 max-w-2xl text-lg text-white/85 sm:text-xl">{t('w.home.lead')}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to={to('/services')} className="btn btn-meadow">{t('hero.ctaPrimary')}<Icon name="arrow" className="flip h-4 w-4" /></Link>
            <Link to={to('/booking')} className="btn btn-line text-white"><Icon name="calendar" className="h-4 w-4" />{t('w.ui.book')}</Link>
            <Link to={to('/donate')} className="btn btn-clay"><Icon name="heart" className="h-4 w-4" />{t('hero.ctaSecondary')}</Link>
          </div>
          {/* Language ribbon: every language visible at once */}
          <div className="mt-12 rounded-[1.5rem] bg-white/8 p-4 ring-1 ring-white/15 backdrop-blur-sm" style={{ background: 'rgb(255 255 255 / .07)' }}>
            <p className="flex items-center gap-2 text-sm font-semibold text-white/80"><Icon name="globe" className="h-4 w-4 text-sky" />{t('w.ui.inYourLanguage')} · {t('w.ui.languagesNote')}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {LANGS.map((l) => (
                <li key={l.code}>
                  <button type="button" lang={l.code} onClick={() => go(l.code as Lang)} aria-current={l.code === lang ? 'true' : undefined}
                    className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors ${l.code === lang ? 'bg-meadow text-pine' : 'bg-white/10 hover:bg-white/20'}`}>{l.name}</button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Hills tone="paper" className="relative" />
      </section>

      {/* NUMBERS (from the 2020-2022 report) */}
      <section className="wrap -mt-2 pb-16">
        <p className="kicker" data-reveal>{t('w.home.factsTitle')}</p>
        <dl className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            [num(report.inquiries, info.locale), t('w.home.fInquiries'), 'bg-white'],
            [num(report.served, info.locale), t('w.home.fServed'), 'bg-meadow-soft'],
            ['12', t('w.home.fLanguages'), 'bg-sky-soft'],
            [String(services.length), t('w.home.fPrograms'), 'bg-sand'],
          ].map(([v, l, c], i) => (
            <div key={i} className={`rounded-[1.5rem] p-6 ring-1 ring-line ${c}`} data-reveal style={{ ['--d' as string]: `${i * 80}ms` }}>
              <dd className="text-4xl sm:text-5xl" style={{ fontFamily: 'var(--font-display)' }} dir="ltr">{v}</dd>
              <dt className="mt-2 text-sm font-semibold text-muted">{l}</dt>
            </div>
          ))}
        </dl>
        <Link to={to('/about/annual-reports')} className="mt-6 inline-flex items-center gap-2 font-bold text-pine underline decoration-meadow decoration-2 underline-offset-4">{t('w.ui.report')}<Icon name="arrow" className="flip h-4 w-4" /></Link>
      </section>

      {/* PROGRAMS: two directories */}
      <section className="bg-white py-20 lg:py-28">
        <div className="wrap">
          <p className="kicker">{t('w.ui.programs')}</p>
          <h2 className="mt-4 max-w-3xl text-4xl sm:text-5xl">{t('programs.sectionTitle')}</h2>
          {[{ label: t('programs.catSettlement'), list: settle, tone: 'bg-sky-soft' }, { label: t('programs.catWellbeing'), list: well, tone: 'bg-meadow-soft' }].map((grp) => (
            <div key={grp.label} className="mt-12">
              <h3 className={`inline-block rounded-full px-4 py-1.5 text-base font-bold ${grp.tone}`} style={{ fontFamily: 'var(--font-body)' }}>{grp.label}</h3>
              <div className="mt-6">
                <SwipeRow label={grp.label} itemWidth="min(76vw, 18.5rem)">
                  {grp.list.map((s) => (
                    <Link key={s.id} to={to(`/services/${s.id}`)} className="group lift block overflow-hidden rounded-[1.5rem] bg-paper ring-1 ring-line">
                      <div className="overflow-hidden"><Photo src={s.images[0]} alt="" sizes="300px" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
                      <div className="p-5">
                        <p className="text-lg font-bold leading-snug">{t(s.nameKey)}</p>
                        <p className="mt-2 line-clamp-3 text-sm text-muted">{t(`pages.services.common.${s.id}.heroSubtitle`)}</p>
                      </div>
                    </Link>
                  ))}
                </SwipeRow>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:items-center lg:py-28">
        <div className="relative lg:col-span-6" data-reveal>
          <Photo src={site.officePhoto} alt="10 Milner Business Court" sizes="(min-width:1024px) 45vw, 100vw" className="aspect-[4/3] w-full rounded-[2rem] object-cover" />
          <div className="absolute -bottom-6 end-6 max-w-xs rounded-2xl bg-pine p-5 text-white shadow-xl">
            <p className="text-sm text-white/70">{t('w.ui.office')}</p>
            <p className="mt-1 font-semibold" dir="ltr">{site.street}<br />{site.city}, {site.region} {site.postal}</p>
          </div>
        </div>
        <div className="lg:col-span-6">
          <p className="kicker">{t('aboutMenu.aboutWori')}</p>
          <h2 className="mt-4 text-4xl sm:text-5xl">{t('w.about.profileTitle')}</h2>
          <div className="prose-w mt-6 text-lg text-muted"><p>{t('w.about.p1')}</p><p>{t('w.about.p2')}</p></div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-meadow-soft p-5"><p className="font-bold">{t('pages.mission.ourMission')}</p><p className="mt-1 text-sm">{t('booking.vision.mission')}</p></div>
            <div className="rounded-2xl bg-sky-soft p-5"><p className="font-bold">{t('pages.mission.ourVision')}</p><p className="mt-1 text-sm">{t('booking.vision.text')}</p></div>
          </div>
          <Link to={to('/about')} className="btn btn-pine mt-8">{t('aboutMenu.aboutWori')}<Icon name="arrow" className="flip h-4 w-4" /></Link>
        </div>
      </section>

      {/* STORIES */}
      <section className="on-dark bg-pine py-20 text-white lg:py-28">
        <div className="wrap">
          <p className="kicker">{t('w.ui.report')}</p>
          <h2 className="mt-4 text-4xl sm:text-5xl">{t('w.home.storiesTitle')}</h2>
          <p className="mt-3 max-w-2xl text-white/70">{t('w.home.storiesNote')}</p>
          <ul className="mt-12 grid gap-5 lg:grid-cols-3">
            {stories.map((s, i) => (
              <li key={s.name} className="flex flex-col rounded-[1.75rem] bg-white/5 p-7 ring-1 ring-white/10" lang={s.lang} dir="ltr" data-reveal style={{ ['--d' as string]: `${i * 100}ms` }}>
                <span aria-hidden className="text-6xl leading-none text-meadow" style={{ fontFamily: 'var(--font-display)' }}>“</span>
                <blockquote className="flex-1 text-[1.05rem] leading-relaxed text-white/90">{s.text}</blockquote>
                <p className="mt-6 flex items-center gap-3 font-bold">{s.name}<span className="rounded-full bg-white/10 px-2 py-0.5 text-xs font-semibold uppercase">{s.lang}</span></p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* GALLERY STRIP */}
      <section className="py-20 lg:py-28">
        <div className="wrap flex flex-wrap items-end justify-between gap-6">
          <div><p className="kicker">{t('w.ui.newsEvents')}</p><h2 className="mt-4 text-4xl sm:text-5xl">{t('w.home.galleryTitle')}</h2><p className="mt-3 max-w-xl text-muted">{t('w.home.galleryLead')}</p></div>
          <Link to={to('/events')} className="btn btn-line">{t('w.ui.seeAll')}<Icon name="arrow" className="flip h-4 w-4" /></Link>
        </div>
        <div className="wrap mt-10">
          <SwipeRow label={t('w.home.galleryTitle')} itemWidth="min(64vw, 17rem)">
            {shots.map((s, i) => (
              <button key={s.src} type="button" onClick={() => setView(i)} className="group relative overflow-hidden rounded-[1.25rem]">
                <Photo src={s.src} alt={s.alt} sizes="272px" className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-pine/85 to-transparent p-3 pt-10 text-start text-sm font-semibold text-white">{s.alt}</span>
              </button>
            ))}
          </SwipeRow>
        </div>
        {view !== null && <Lightbox shots={shots} index={view} onIndex={setView} onClose={() => setView(null)} />}
      </section>

      {/* PARTNERS STRIP */}
      <section className="border-y border-line bg-white py-12">
        <div className="wrap">
          <p className="kicker">{t('w.partners.funders')} · {t('w.partners.partners')}</p>
          <ul className="mt-6 grid grid-cols-3 items-center gap-6 sm:grid-cols-4 lg:grid-cols-7">
            {[...partners.funders, ...partners.partners].slice(0, 14).map((p) => (
              <li key={p.name}><Link to={to('/partners')} title={p.name}><img src={p.logo.replace(/\.webp$/, '-sm.webp')} alt={p.name} loading="lazy" className="mx-auto h-14 w-auto max-w-full object-contain mix-blend-multiply grayscale transition hover:grayscale-0" /></Link></li>
            ))}
          </ul>
        </div>
      </section>

      <ActBand />
    </>
  );
}
