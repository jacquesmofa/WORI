import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LANGS, useLang, useSwitchLang, type Lang } from '../lib/i18n';
import { site, programs, albums, awards, people, reports, funders, partners, num, GROUPS, egyptImage, sudanImage, news } from '../lib/content';
import Photo from '../components/Photo';
import Icon from '../components/Icon';
import Slideshow, { useSlides } from '../components/Slideshow';
import { ActBand, SwipeRow, GROUP_TONE } from '../components/Bits';

const SLIDE_MS = 6000;

export default function Home() {
  const { t, to, lang, info } = useLang();
  const go = useSwitchLang();
  // The welcome word cycles through the 12 languages (starts with the visitor's own)
  const [w, setW] = useState(LANGS.findIndex((l) => l.code === lang));
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setW((i) => (i + 1) % LANGS.length), 2400);
    return () => clearInterval(id);
  }, []);
  const word = LANGS[w];
  const slides = site.slides.map((s) => ({ image: s.image, alt: t(`home.slides.${s.id}`) }));
  const sh = useSlides(slides.length, SLIDE_MS);
  const cur = site.slides[sh.i];
  const s25 = reports.stats2025;
  const featured = ['strong', 'sankofa', 'gov', 'unhcr'].map((id) => awards.find((a) => a.id === id)!);
  const albumCards = albums.filter((a) => a.id !== 'canada26').slice(0, 8);

  return (
    <>
      {/* HERO: bright full-bleed slideshow of WORI's own photos */}
      <section className="on-dark relative isolate min-h-[88svh] overflow-hidden bg-pine text-white" onMouseEnter={() => sh.setPaused(true)} onMouseLeave={() => sh.setPaused(false)} aria-roledescription="carousel" aria-label={t('home.galleryTitle')}>
        <Slideshow slides={slides} index={sh.i} onSwipe={sh.go} className="-z-10" />
        <div aria-hidden className="hero-shade absolute inset-0 -z-10" />
        <div className="wrap flex min-h-[88svh] flex-col justify-end pb-8 pt-24 md:justify-center md:pb-24">
          <p className="kicker">{t('home.kicker')}</p>
          <p className="mt-6 h-[1.3em] text-3xl text-meadow drop-shadow sm:text-5xl" aria-live="off" lang={word.code} dir={word.dir} style={{ fontFamily: word.dir === 'rtl' || ['am', 'ti'].includes(word.code) ? undefined : 'var(--font-display)' }}>
            <span key={w} className="word-in inline-block">{word.welcome}</span>
          </p>
          <h1 className="mt-3 max-w-3xl text-[2.4rem] drop-shadow-[0_2px_18px_rgb(0_0_0/.35)] sm:text-6xl lg:text-[4.2rem]">{t('home.title')}</h1>
          <p className="mt-5 max-w-xl text-lg text-white/90 drop-shadow sm:text-xl">{t('home.lead')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={to('/services')} className="btn btn-meadow">{t('home.ctaPrograms')}<Icon name="arrow" className="flip h-4 w-4" /></Link>
            <a href={site.booking} target="_blank" rel="noopener" className="btn bg-white text-pine"><Icon name="calendar" className="h-4 w-4" />{t('ui.book')}</a>
            <Link to={to('/donate')} className="btn btn-clay"><Icon name="heart" className="h-4 w-4" />{t('nav.donate')}</Link>
          </div>
          {/* Caption + controls */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <Link to={to(`/events/${cur.album}`)} className="flex max-w-md items-center gap-3 rounded-full bg-pine/55 py-2 pe-4 ps-2 text-sm font-semibold ring-1 ring-white/20 backdrop-blur hover:bg-pine/75">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-meadow text-pine"><Icon name="expand" className="h-4 w-4" /></span>
              <span className="line-clamp-2">{t(`home.slides.${cur.id}`)}</span>
            </Link>
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5" role="tablist">
                {slides.map((s, k) => (
                  <button key={s.image} type="button" role="tab" aria-selected={k === sh.i} aria-label={`${k + 1} / ${slides.length}`} onClick={() => sh.setI(k)} className="group py-3">
                    <span className="block h-1 w-6 overflow-hidden rounded-full bg-white/35 sm:w-8">
                      {k === sh.i && <span key={sh.i + (sh.paused ? 'p' : '')} className={`block h-full w-full bg-white ${sh.motion && !sh.paused ? 'bar-run' : ''}`} style={{ ['--dur' as string]: `${SLIDE_MS}ms` }} />}
                      {k < sh.i && <span className="block h-full w-full bg-white/80" />}
                    </span>
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => sh.go(-1)} aria-label={t('ui.prev')} className="grid h-10 w-10 place-items-center rounded-full bg-white/15 ring-1 ring-white/25 backdrop-blur hover:bg-white/30"><Icon name="left" className="flip h-5 w-5" /></button>
              <button type="button" onClick={() => sh.go(1)} aria-label={t('ui.next')} className="grid h-10 w-10 place-items-center rounded-full bg-white/15 ring-1 ring-white/25 backdrop-blur hover:bg-white/30"><Icon name="right" className="flip h-5 w-5" /></button>
            </div>
          </div>
        </div>
      </section>

      {/* LANGUAGE RIBBON: every language visible at once (signature) */}
      <section className="border-b border-line bg-white">
        <div className="wrap flex flex-col gap-3 py-5 lg:flex-row lg:items-center lg:gap-6">
          <p className="flex shrink-0 items-center gap-2 text-sm font-bold"><Icon name="globe" className="h-5 w-5 text-sky" />{t('ui.inYourLanguage')}</p>
          <ul className="flex flex-wrap gap-2">
            {LANGS.map((l) => (
              <li key={l.code}>
                <button type="button" lang={l.code} onClick={() => go(l.code as Lang)} aria-current={l.code === lang ? 'true' : undefined}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors ${l.code === lang ? 'bg-pine text-white' : 'bg-paper ring-1 ring-line hover:ring-pine'}`}>{l.name}</button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* IMPACT (2025 Annual Report) */}
      <section className="wrap py-16 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <p className="kicker" data-reveal>{t('home.statsTitle')}</p>
          <Link to={to('/about/annual-reports')} className="inline-flex items-center gap-2 text-sm font-bold text-pine underline decoration-meadow decoration-2 underline-offset-4">{t('home.statsSource')}<Icon name="arrow" className="flip h-4 w-4" /></Link>
        </div>
        <dl className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            [`${num(s25.since2020, info.locale)}+`, t('home.s1'), 'bg-white'],
            [num(s25.served, info.locale), t('home.s2'), 'bg-meadow-soft'],
            [`~${num(s25.pantry, info.locale)}`, t('home.s3'), 'bg-sky-soft'],
            [`${s25.languages}+`, t('home.s4'), 'bg-sand'],
          ].map(([v, l, c], i) => (
            <div key={i} className={`rounded-[1.5rem] p-6 ring-1 ring-line ${c}`} data-reveal style={{ ['--d' as string]: `${i * 80}ms` }}>
              <dd className="text-4xl sm:text-5xl" style={{ fontFamily: 'var(--font-display)' }} dir="ltr">{v}</dd>
              <dt className="mt-2 text-sm font-semibold text-muted">{l}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* PROGRAMS by group */}
      <section className="bg-white py-20 lg:py-28">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="kicker">{t('home.programsKicker')}</p>
              <h2 className="mt-4 max-w-3xl text-4xl sm:text-5xl">{t('home.programsTitle')}</h2>
              <p className="mt-4 max-w-2xl text-lg text-muted">{t('home.programsLead')}</p>
            </div>
            <Link to={to('/services')} className="btn btn-line">{t('ui.allPrograms')}<Icon name="arrow" className="flip h-4 w-4" /></Link>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {GROUPS.map((g, gi) => {
              const list = programs.filter((p) => p.group === g);
              const cover = (g === 'care' ? list.find((p) => p.id === 'seniors')! : list.find((p) => p.photos[0])!).photos[0];
              return (
                <div key={g} className="flex flex-col overflow-hidden rounded-[1.75rem] bg-paper ring-1 ring-line" data-reveal style={{ ['--d' as string]: `${gi * 80}ms` }}>
                  <div className="relative">
                    <Photo src={cover} alt="" sizes="(min-width:1280px) 22vw, (min-width:768px) 45vw, 100vw" className="aspect-[16/10] w-full object-cover" />
                    <span className={`absolute bottom-0 start-0 m-3 rounded-full px-3.5 py-1.5 text-sm font-bold shadow ${GROUP_TONE[g]}`}>{t(`groups.${g}`)}</span>
                  </div>
                  <ul className="flex-1 divide-y divide-line p-2">
                    {list.map((p) => (
                      <li key={p.id}>
                        <Link to={to(`/services/${p.id}`)} className="group flex gap-3 rounded-xl p-3 hover:bg-white">
                          <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${GROUP_TONE[g]}`}><Icon name={p.icon} className="h-5 w-5" /></span>
                          <span className="min-w-0">
                            <span className="flex items-center gap-1 font-bold leading-snug group-hover:text-sky">{t(`programs.list.${p.id}.name`)}</span>
                            <span className="mt-0.5 block text-sm text-muted">{t(`programs.list.${p.id}.short`)}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:items-center lg:py-28">
        <div className="relative lg:col-span-6" data-reveal>
          <Photo src={site.officePhoto} alt="10 Milner Business Court, Scarborough" sizes="(min-width:1024px) 45vw, 100vw" className="aspect-[4/3] w-full rounded-[2rem] object-cover" />
          <div className="absolute -bottom-6 end-6 max-w-xs rounded-2xl bg-pine p-5 text-white shadow-xl">
            <p className="text-sm text-white/70">{t('ui.office')}</p>
            <p className="mt-1 font-semibold" dir="ltr">{site.offices[0].street}<br />{site.offices[0].city}, {site.offices[0].region} {site.offices[0].postal}</p>
          </div>
        </div>
        <div className="lg:col-span-6">
          <p className="kicker">{t('home.whoKicker')}</p>
          <h2 className="mt-4 text-4xl sm:text-5xl">{t('home.whoTitle')}</h2>
          <div className="prose-w mt-6 text-lg text-muted"><p>{t('about.p1')}</p><p>{t('about.p2')}</p></div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-meadow-soft p-5"><p className="font-bold">{t('about.missionTitle')}</p><p className="mt-1 text-sm">{t('about.mission')}</p></div>
            <div className="rounded-2xl bg-sky-soft p-5"><p className="font-bold">{t('about.visionTitle')}</p><p className="mt-1 text-sm">{t('about.vision')}</p></div>
          </div>
          <Link to={to('/about')} className="btn btn-pine mt-8">{t('nav.aboutWori')}<Icon name="arrow" className="flip h-4 w-4" /></Link>
        </div>
      </section>

      {/* LEADERSHIP & AWARDS */}
      <section className="on-dark bg-pine py-20 text-white lg:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:mx-0">
              <div aria-hidden className="absolute -inset-3 rotate-3 rounded-[2.25rem] bg-meadow/25" />
              <Photo src={people.ed.photo} alt={people.ed.name} sizes="400px" className="relative aspect-[4/5] w-full rounded-[2rem] object-cover object-top" />
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="kicker">{t('home.awardsKicker')}</p>
            <h2 className="mt-4 text-4xl sm:text-5xl">{t('home.awardsTitle')}</h2>
            <p className="mt-5 max-w-2xl text-lg text-white/80">{t('home.awardsLead')}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {featured.map((a) => (
                <li key={a.id} className="flex items-center gap-4 rounded-2xl bg-white/5 p-3 ring-1 ring-white/10">
                  <Photo src={a.image} alt="" sizes="96px" className="h-16 w-16 shrink-0 rounded-xl bg-white object-cover" />
                  <span><span className="block font-bold leading-snug">{t(`awards.items.${a.id}.t`)}</span><span className="text-sm text-white/65">{t(`awards.items.${a.id}.o`)}</span></span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={to('/about/awards')} className="btn btn-meadow"><Icon name="award" className="h-4 w-4" />{t('home.awardsCta')}</Link>
              <Link to={to('/about/executive-director')} className="btn btn-line text-white">{t('nav.ed')}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* NEWS */}
      <section className="wrap py-20 lg:py-24">
        <p className="kicker">{t('home.newsKicker')}</p>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <a href={news.ircc} target="_blank" rel="noopener" className="lift flex flex-col rounded-[1.75rem] bg-sand p-7 ring-1 ring-line" data-reveal>
            <Icon name="news" className="h-7 w-7 text-clay" />
            <h3 className="mt-4 text-2xl">{t('news.irccTitle')}</h3>
            <p className="mt-2 flex-1 text-muted">{t('news.irccText')}</p>
            <span className="mt-5 inline-flex items-center gap-2 font-bold">{t('news.irccLink')}<Icon name="arrowUp" className="flip h-4 w-4" /></span>
          </a>
          {[{ k: 'sudan', img: sudanImage }, { k: 'egypt', img: egyptImage }].map((n, i) => (
            <Link key={n.k} to={to(`/news#${n.k}`)} className="lift group overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-line" data-reveal style={{ ['--d' as string]: `${(i + 1) * 90}ms` }}>
              <Photo src={n.img} alt="" sizes="(min-width:1024px) 30vw, 100vw" className="aspect-[16/9] w-full object-cover" />
              <div className="p-6"><h3 className="text-2xl">{t(`news.${n.k}Title`)}</h3><p className="mt-2 line-clamp-3 text-muted">{t(`news.${n.k}Text`)}</p></div>
            </Link>
          ))}
        </div>
      </section>

      {/* GALLERY: albums */}
      <section className="bg-white py-20 lg:py-28">
        <div className="wrap flex flex-wrap items-end justify-between gap-6">
          <div><p className="kicker">{t('home.galleryKicker')}</p><h2 className="mt-4 text-4xl sm:text-5xl">{t('home.galleryTitle')}</h2><p className="mt-3 max-w-xl text-muted">{t('home.galleryLead')}</p></div>
          <Link to={to('/events')} className="btn btn-line">{t('ui.seeAll')}<Icon name="arrow" className="flip h-4 w-4" /></Link>
        </div>
        <div className="wrap mt-10">
          <SwipeRow label={t('home.galleryTitle')} itemWidth="min(70vw, 17rem)">
            {albumCards.map((a) => (
              <Link key={a.id} to={to(`/events/${a.id}`)} className="group relative block overflow-hidden rounded-[1.25rem]">
                <Photo src={a.id === 'awards25' ? site.slides[0].image : a.photos[0]} alt="" sizes="272px" className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-pine/90 via-pine/50 to-transparent p-4 pt-14 text-white">
                  <span className="block text-xs font-semibold text-meadow">{t(`events.albums.${a.id}.w`)}</span>
                  <span className="mt-1 block font-bold leading-snug">{t(`events.albums.${a.id}.t`)}</span>
                  <span className="mt-1 block text-xs text-white/70">{a.photos.length} {t('ui.photos')}</span>
                </span>
              </Link>
            ))}
          </SwipeRow>
        </div>
      </section>

      {/* FUNDERS & PARTNERS */}
      <section className="border-y border-line bg-paper py-12">
        <div className="wrap">
          <p className="kicker">{t('home.funderKicker')}</p>
          <ul className="mt-6 grid grid-cols-3 items-center gap-6 sm:grid-cols-4 lg:grid-cols-8">
            {[...funders.map((f) => ({ ...f, href: '/about/funders' })), ...partners.slice(0, 13).map((p) => ({ ...p, href: '/about/partners' }))].map((p) => (
              <li key={p.name}><Link to={to(p.href)} title={p.name} className="block rounded-xl bg-white p-2 ring-1 ring-line"><img src={p.logo.replace(/\.webp$/, '-sm.webp')} alt={p.name} loading="lazy" className="mx-auto h-12 w-auto max-w-full object-contain" /></Link></li>
            ))}
          </ul>
        </div>
      </section>

      <ActBand />
    </>
  );
}
