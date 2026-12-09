import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { services, site } from '../lib/content';
import Photo from '../components/Photo';
import Icon from '../components/Icon';
import Lightbox from '../components/Lightbox';
import { ActBand, PageHero, SwipeRow } from '../components/Bits';
import NotFound from './NotFound';

export function Programs() {
  const { t, to } = useLang();
  const [grp, setGrp] = useState('all');
  const list = services.filter((s) => grp === 'all' || s.group === grp);
  const tabs = [['all', t('pages.services.common.catAll') || t('common.all')], ['settlement', t('programs.catSettlement')], ['wellbeing', t('programs.catWellbeing')]];
  return (
    <>
      <PageHero kicker={t('w.ui.programs')} title={t('programs.sectionTitle')} lead={t('w.home.lead')} image={site.heroPhotos[1]} crumbs={[{ to: to('/services'), label: t('w.ui.programs') }]}>
        <div role="tablist" className="mt-8 flex flex-wrap gap-2">
          {tabs.map(([id, label]) => <button key={id} role="tab" type="button" aria-selected={grp === id} onClick={() => setGrp(id)} className={`rounded-full px-5 py-2.5 text-sm font-bold ${grp === id ? 'bg-meadow text-pine' : 'bg-white/10 text-white hover:bg-white/20'}`}>{label}</button>)}
        </div>
      </PageHero>
      <section className="wrap py-14 lg:py-20">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s, i) => (
            <li key={s.id} data-reveal style={{ ['--d' as string]: `${(i % 3) * 80}ms` }}>
              <Link to={to(`/services/${s.id}`)} className="group lift flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-line">
                <div className="relative overflow-hidden">
                  <Photo src={s.images[0]} alt="" sizes="(min-width:1024px) 30vw, 50vw" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className={`absolute start-4 top-4 rounded-full px-3 py-1 text-xs font-bold ${s.group === 'settlement' ? 'bg-sky-soft' : 'bg-meadow-soft'}`}>{t(s.group === 'settlement' ? 'programs.catSettlement' : 'programs.catWellbeing')}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-2xl">{t(s.nameKey)}</h2>
                  <p className="mt-3 line-clamp-4 flex-1 text-muted">{t(`pages.services.common.${s.id}.heroSubtitle`)}</p>
                  <span className="mt-5 inline-flex items-center gap-2 font-bold text-pine">{t('common.learnMore')}<Icon name="arrow" className="flip h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <ActBand />
    </>
  );
}

type Section = { title: string; description: string };

export function Program() {
  const { id } = useParams();
  const { t, tv, to } = useLang();
  const [view, setView] = useState<number | null>(null);
  const s = services.find((x) => x.id === id);
  if (!s) return <NotFound />;
  const sec = tv<Record<string, Section>>(`pages.services.${s.id}.sections`) || {};
  const sections = Object.values(sec);
  const steps = [1, 2, 3, 4].map((n) => ({ title: t(`pages.services.common.step${n}Title`), text: t(`pages.services.common.step${n}Desc`) })).filter((x) => x.title);
  const elig = Object.values(tv<Record<string, string>>('pages.services.common.eligibilityItems') || {});
  const shots = s.images.map((src) => ({ src, alt: t(s.nameKey) }));
  const others = services.filter((x) => x.id !== s.id && x.group === s.group);
  return (
    <>
      <PageHero kicker={t(s.group === 'settlement' ? 'programs.catSettlement' : 'programs.catWellbeing')} title={t(`pages.services.common.${s.id}.heroTitle`) || t(s.nameKey)} lead={t(`pages.services.common.${s.id}.heroSubtitle`)} image={s.images[0]}
        crumbs={[{ to: to('/services'), label: t('w.ui.programs') }, { to: to(`/services/${s.id}`), label: t(s.nameKey) }]}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to={to('/booking')} className="btn btn-meadow"><Icon name="calendar" className="h-4 w-4" />{t('w.ui.book')}</Link>
          <a href={`tel:${site.phones[0].tel}`} className="btn btn-line text-white"><Icon name="phone" className="h-4 w-4" /><span dir="ltr">{site.phones[0].display}</span></a>
        </div>
      </PageHero>
      <section className="wrap grid gap-12 py-14 lg:grid-cols-12 lg:py-20">
        <div className="space-y-5 lg:col-span-8">
          {sections.map((x, i) => (
            <article key={i} className="rounded-[1.75rem] bg-white p-7 ring-1 ring-line sm:p-9" data-reveal>
              <span className="text-sm font-bold text-sky">{String(i + 1).padStart(2, '0')}</span>
              <h2 className="mt-2 text-2xl sm:text-3xl">{x.title}</h2>
              <p className="mt-3 whitespace-pre-line text-lg text-muted">{x.description}</p>
            </article>
          ))}
          {s.images.length > 1 && (
            <div className="grid grid-cols-3 gap-3">
              {s.images.slice(1, 4).map((src, i) => <button key={src} type="button" onClick={() => setView(i + 1)} className="overflow-hidden rounded-2xl"><Photo src={src} alt={t(s.nameKey)} sizes="25vw" className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105" /></button>)}
            </div>
          )}
        </div>
        <aside className="lg:col-span-4">
          <div className="space-y-4 lg:sticky lg:top-32">
            <div className="rounded-[1.75rem] bg-pine p-7 text-white on-dark">
              <h2 className="text-2xl">{t('pages.services.common.howToAccess')}</h2>
              <ol className="mt-5 space-y-4">{steps.map((st, i) => <li key={i} className="flex gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-meadow text-sm font-bold text-pine">{i + 1}</span><span><span className="block font-bold">{st.title}</span><span className="text-sm text-white/75">{st.text}</span></span></li>)}</ol>
              <Link to={to('/booking')} className="btn btn-meadow mt-6 w-full">{t(`pages.services.${s.id}.ctaLabel`) || t('w.ui.book')}</Link>
            </div>
            {elig.length > 0 && (
              <div className="rounded-[1.75rem] bg-meadow-soft p-7">
                <h2 className="text-xl">{t('pages.services.common.eligibility')}</h2>
                <ul className="mt-3 space-y-2 text-sm">{elig.map((e) => <li key={e} className="flex gap-2"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0" />{e}</li>)}</ul>
              </div>
            )}
          </div>
        </aside>
      </section>
      {others.length > 0 && (
        <section className="bg-white py-14">
          <div className="wrap">
            <h2 className="text-3xl">{t('pages.services.common.relatedPrograms')}</h2>
            <div className="mt-8">
              <SwipeRow label={t('pages.services.common.relatedPrograms')} itemWidth="min(72vw, 17rem)">
                {others.map((x) => (
                  <Link key={x.id} to={to(`/services/${x.id}`)} className="lift block overflow-hidden rounded-[1.5rem] bg-paper ring-1 ring-line">
                    <Photo src={x.images[0]} alt="" sizes="272px" className="aspect-[4/3] w-full object-cover" />
                    <p className="p-4 font-bold">{t(x.nameKey)}</p>
                  </Link>
                ))}
              </SwipeRow>
            </div>
          </div>
        </section>
      )}
      {view !== null && <Lightbox shots={shots} index={view} onIndex={setView} onClose={() => setView(null)} />}
      <ActBand />
    </>
  );
}
