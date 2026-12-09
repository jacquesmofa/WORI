import { Link } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { site, team, board, volunteers, report, money, num } from '../lib/content';
import Photo from '../components/Photo';
import Icon from '../components/Icon';
import { ActBand, Initials, PageHero } from '../components/Bits';

type Value = { title: string; description: string };

function Person({ p }: { p: { name: string; role: string; photo?: string } }) {
  const { t } = useLang();
  return (
    <li className="lift overflow-hidden rounded-[1.5rem] bg-white ring-1 ring-line" data-reveal>
      <div className="aspect-[4/5] overflow-hidden bg-sand">{p.photo ? <Photo src={p.photo} alt={p.name} sizes="(min-width:1024px) 20vw, 45vw" className="h-full w-full object-cover object-top" /> : <Initials name={p.name} />}</div>
      <div className="p-4"><p className="font-bold leading-snug" dir="ltr" style={{ textAlign: 'start' }}>{p.name}</p><p className="mt-1 text-sm text-muted">{t(`w.${p.role}`)}</p></div>
    </li>
  );
}

export function About() {
  const { t, tv, to } = useLang();
  const values = tv<Value[]>('pages.mission.values') || [];
  const crumbs = [{ to: to('/about'), label: t('nav.about') }];
  return (
    <>
      <PageHero kicker={t('nav.about')} title={t('aboutMenu.aboutWori')} lead={t('w.home.lead')} image={site.heroPhotos[3]} crumbs={crumbs} />
      <section className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-7">
          <h2 className="text-4xl">{t('w.about.profileTitle')}</h2>
          <div className="prose-w mt-6 text-lg text-muted"><p>{t('w.about.p1')}</p><p>{t('w.about.p2')}</p><p>{t('w.about.p3')}</p></div>
        </div>
        <aside className="space-y-4 lg:col-span-5">
          <div className="rounded-[1.75rem] bg-meadow-soft p-7"><p className="kicker">{t('pages.mission.ourMission')}</p><p className="mt-3 text-lg">{t('booking.vision.mission')}</p></div>
          <div className="rounded-[1.75rem] bg-sky-soft p-7"><p className="kicker">{t('pages.mission.ourVision')}</p><p className="mt-3 text-lg">{t('booking.vision.text')}</p></div>
        </aside>
      </section>
      <section className="bg-white py-16 lg:py-24">
        <div className="wrap grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { to: '/about/mission', icon: 'leaf', label: t('aboutMenu.missionVision') },
            { to: '/about/executive-director', icon: 'mail', label: t('aboutMenu.executiveDirector') },
            { to: '/about/board', icon: 'users', label: t('aboutMenu.boardManagement') },
            { to: '/about/annual-reports', icon: 'file', label: t('w.ui.report') },
          ].map((c) => (
            <Link key={c.to} to={to(c.to)} className="lift group flex items-center gap-4 rounded-[1.5rem] bg-paper p-6 ring-1 ring-line">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-meadow"><Icon name={c.icon} /></span>
              <span className="flex-1 font-bold">{c.label}</span><Icon name="arrow" className="flip h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
        <div className="wrap mt-16">
          <h2 className="text-4xl">{t('pages.mission.ourSixCoreValues')}</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => <li key={i} className="rounded-[1.5rem] bg-paper p-6 ring-1 ring-line" data-reveal><span className="text-3xl text-meadow" style={{ fontFamily: 'var(--font-display)' }}>0{i + 1}</span><h3 className="mt-2 text-xl">{v.title}</h3><p className="mt-2 text-muted">{v.description}</p></li>)}
          </ul>
        </div>
      </section>
      <ActBand />
    </>
  );
}

export function Mission() {
  const { t, tv, to } = useLang();
  const values = tv<Value[]>('pages.mission.values') || [];
  return (
    <>
      <PageHero kicker={t('nav.about')} title={t('pages.mission.title')} lead={t('pages.mission.subtitle')} crumbs={[{ to: to('/about'), label: t('nav.about') }, { to: to('/about/mission'), label: t('aboutMenu.missionVision') }]} />
      <section className="wrap grid gap-5 py-16 lg:grid-cols-2 lg:py-24">
        <div className="rounded-[2rem] bg-pine p-8 text-white on-dark sm:p-12" data-reveal><p className="kicker">{t('pages.mission.ourMission')}</p><p className="mt-5 text-2xl leading-snug" style={{ fontFamily: 'var(--font-display)' }}>{t('booking.vision.mission')}</p></div>
        <div className="rounded-[2rem] bg-sky p-8 sm:p-12" data-reveal><p className="kicker">{t('pages.mission.ourVision')}</p><p className="mt-5 text-2xl leading-snug" style={{ fontFamily: 'var(--font-display)' }}>{t('booking.vision.text')}</p></div>
      </section>
      <section className="wrap pb-16">
        <h2 className="text-4xl">{t('pages.mission.whatWeStandFor')}</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {values.map((v, i) => <li key={i} className="lift rounded-[1.5rem] bg-white p-7 ring-1 ring-line" data-reveal><span className="text-4xl text-meadow" style={{ fontFamily: 'var(--font-display)' }}>0{i + 1}</span><h3 className="mt-3 text-2xl">{v.title}</h3><p className="mt-2 text-muted">{v.description}</p></li>)}
        </ol>
      </section>
      <ActBand />
    </>
  );
}

export function Director() {
  const { t, to } = useLang();
  const ed = team[0];
  return (
    <>
      <PageHero kicker={t('aboutMenu.executiveDirector')} title={t('w.about.edTitle')} crumbs={[{ to: to('/about'), label: t('nav.about') }, { to: to('/about/executive-director'), label: t('aboutMenu.executiveDirector') }]} />
      <section className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-4">
          <div className="overflow-hidden rounded-[2rem] bg-sand lg:sticky lg:top-32"><Photo src={ed.photo} alt={ed.name} sizes="(min-width:1024px) 30vw, 100vw" className="aspect-[4/5] w-full object-cover object-top" /></div>
        </div>
        <article className="lg:col-span-7 lg:col-start-6">
          <p className="text-2xl leading-snug" style={{ fontFamily: 'var(--font-display)' }}>{t('w.about.ed1')}</p>
          <div className="prose-w mt-6 text-lg text-muted"><p>{t('w.about.ed2')}</p><p>{t('w.about.ed3')}</p></div>
          <p className="mt-8 text-xl font-bold" dir="ltr" style={{ textAlign: 'start' }}>{ed.name}</p>
          <p className="text-muted">{t('w.role.ed')}</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link to={to('/about/annual-reports')} className="btn btn-pine"><Icon name="file" className="h-4 w-4" />{t('w.ui.report')}</Link><Link to={to('/contact')} className="btn btn-line">{t('nav.contact')}</Link></div>
        </article>
      </section>
    </>
  );
}

export function Board() {
  const { t, to } = useLang();
  return (
    <>
      <PageHero kicker={t('nav.about')} title={t('aboutMenu.boardManagement')} lead={t('w.about.reportSource')} crumbs={[{ to: to('/about'), label: t('nav.about') }, { to: to('/about/board'), label: t('aboutMenu.boardManagement') }]} />
      <section className="wrap py-16 lg:py-20">
        <h2 className="text-4xl">{t('w.about.teamTitle')}</h2>
        <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">{team.map((p) => <Person key={p.name} p={p} />)}</ul>
        <h2 className="mt-16 text-4xl">{t('w.about.boardTitle')}</h2>
        <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">{board.map((p) => <Person key={p.name} p={p} />)}</ul>
        <h2 className="mt-16 text-4xl">{t('w.about.volunteersTitle')}</h2>
        <ul className="mt-6 flex flex-wrap gap-2" dir="ltr">{volunteers.map((v) => <li key={v} className="rounded-full bg-white px-4 py-2 font-medium ring-1 ring-line">{v}</li>)}</ul>
        <Link to={to('/volunteer')} className="btn btn-meadow mt-10"><Icon name="users" className="h-4 w-4" />{t('nav.volunteer')}</Link>
      </section>
    </>
  );
}

export function Report() {
  const { t, to, info } = useLang();
  const max = Math.max(...report.years.map((y) => y.revenue));
  const items = ['i1', 'i2', 'i3', 'i4', 'i5'];
  return (
    <>
      <PageHero kicker={t('nav.about')} title={t('w.report.title')} lead={t('w.report.lead')} crumbs={[{ to: to('/about'), label: t('nav.about') }, { to: to('/about/annual-reports'), label: t('w.ui.report') }]}>
        <a href={report.pdf} download className="btn btn-meadow mt-8"><Icon name="download" className="h-4 w-4" />{t('w.report.download')}</a>
      </PageHero>
      <section className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-8">
          <dl className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-[1.5rem] bg-white p-7 ring-1 ring-line"><dd className="text-5xl" style={{ fontFamily: 'var(--font-display)' }} dir="ltr">{num(report.inquiries, info.locale)}</dd><dt className="mt-2 font-semibold text-muted">{t('w.home.fInquiries')}</dt></div>
            <div className="rounded-[1.5rem] bg-meadow-soft p-7"><dd className="text-5xl" style={{ fontFamily: 'var(--font-display)' }} dir="ltr">{num(report.served, info.locale)}</dd><dt className="mt-2 font-semibold text-muted">{t('w.home.fServed')}</dt></div>
          </dl>
          <div className="mt-10 rounded-[1.75rem] bg-white p-6 ring-1 ring-line sm:p-8">
            <div className="flex flex-wrap gap-5 text-sm font-semibold">
              <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-meadow" />{t('w.report.revenue')}</span>
              <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-sky" />{t('w.report.expenses')}</span>
              <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-clay" />{t('w.report.refugee')}</span>
            </div>
            <ul className="mt-6 space-y-6">
              {report.years.map((y) => (
                <li key={y.year}>
                  <p className="font-bold" dir="ltr" style={{ textAlign: 'start' }}>{y.year}</p>
                  {[['bg-meadow', y.revenue], ['bg-sky', y.expenses], ['bg-clay', y.refugee]].map(([c, v]) => (
                    <div key={c as string} className="mt-1.5 flex items-center gap-3">
                      <span className={`h-3 rounded-full ${c}`} style={{ width: `${Math.max(4, ((v as number) / max) * 75)}%` }} />
                      <span className="shrink-0 text-sm tabular-nums text-muted" dir="ltr">{money(v as number, info.locale)}</span>
                    </div>
                  ))}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-muted">{t('w.report.statementNote')}</p>
          </div>
          <h2 className="mt-14 text-3xl">{t('w.report.improveTitle')}</h2>
          <ol className="mt-6 space-y-3">{items.map((k, i) => <li key={k} className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-line"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-meadow font-bold">{i + 1}</span>{t(`w.report.${k}`)}</li>)}</ol>
        </div>
        <aside className="lg:col-span-4">
          <a href={report.pdf} download className="lift block overflow-hidden rounded-[1.5rem] bg-white ring-1 ring-line lg:sticky lg:top-32">
            <img src={report.cover} alt={t('w.report.title')} loading="lazy" width={800} height={1035} className="w-full" />
            <span className="flex items-center gap-2 p-4 font-bold"><Icon name="download" className="h-5 w-5 text-sky" />{t('w.report.download')}</span>
          </a>
        </aside>
      </section>
    </>
  );
}
