import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { LANGS, useLang } from '../lib/i18n';
import { albums, partners, site, services } from '../lib/content';
import Photo from '../components/Photo';
import Icon from '../components/Icon';
import Lightbox from '../components/Lightbox';
import { ActBand, PageHero } from '../components/Bits';

export function Events() {
  const { t, to } = useLang();
  const [album, setAlbum] = useState(albums[0].id);
  const [limit, setLimit] = useState(24);
  const [view, setView] = useState<number | null>(null);
  const a = albums.find((x) => x.id === album)!;
  const shots = useMemo(() => a.photos.map((src) => ({ src, alt: t(`w.${a.labelKey}`) })), [a, t]);
  return (
    <>
      <PageHero kicker={t('w.ui.newsEvents')} title={t('w.home.galleryTitle')} lead={t('w.home.galleryLead')} image={albums[0].photos[0]} crumbs={[{ to: to('/events'), label: t('w.ui.newsEvents') }]} />
      <section className="wrap py-12 lg:py-16">
        <div role="tablist" className="snap-row" style={{ gridAutoColumns: 'max-content' }}>
          {albums.map((x) => (
            <button key={x.id} role="tab" type="button" aria-selected={x.id === album} onClick={() => { setAlbum(x.id); setLimit(24); }}
              className={`flex items-center gap-2 rounded-full py-1.5 pe-4 ps-1.5 text-sm font-bold transition-colors ${x.id === album ? 'bg-pine text-white' : 'bg-white ring-1 ring-line hover:ring-pine'}`}>
              <img src={x.photos[0].replace(/\.webp$/, '-sm.webp')} alt="" className="h-8 w-8 rounded-full object-cover" loading="lazy" />{t(`w.${x.labelKey}`)}<span className="opacity-60">{x.photos.length}</span>
            </button>
          ))}
        </div>
        <ul key={album} className="columns-gallery mt-8">
          {shots.slice(0, limit).map((s, i) => (
            <li key={s.src} className="mb-2.5 break-inside-avoid md:mb-3.5">
              <button type="button" onClick={() => setView(i)} className="group block w-full overflow-hidden rounded-2xl bg-sand">
                <Photo src={s.src} alt={`${s.alt} ${i + 1}`} sizes="(min-width:1200px) 24vw, (min-width:768px) 32vw, 50vw" className="w-full transition-transform duration-700 group-hover:scale-[1.04]" />
              </button>
            </li>
          ))}
        </ul>
        {limit < shots.length && <div className="mt-8 text-center"><button type="button" onClick={() => setLimit((l) => l + 24)} className="btn btn-pine">{t('common.loadMorePhotos')} ({shots.length - limit})</button></div>}
      </section>
      {view !== null && <Lightbox shots={shots} index={view} onIndex={setView} onClose={() => setView(null)} />}
      <ActBand />
    </>
  );
}

export function Partners() {
  const { t, to } = useLang();
  const Card = ({ p }: { p: { name: string; logo: string; url?: string } }) => {
    const inner = (<><span className="grid h-28 place-items-center rounded-xl bg-white p-3"><img src={p.logo.replace(/\.webp$/, '-sm.webp')} alt="" loading="lazy" className="max-h-24 w-auto object-contain" /></span><span className="mt-3 block text-center text-sm font-semibold" dir="ltr">{p.name}</span></>);
    return <li className="lift rounded-[1.25rem] bg-paper p-3 ring-1 ring-line">{p.url ? <a href={p.url} target="_blank" rel="noopener">{inner}</a> : inner}</li>;
  };
  return (
    <>
      <PageHero kicker={t('nav.news')} title={t('newsMenu.partners')} lead={t('w.partners.lead')} crumbs={[{ to: to('/partners'), label: t('newsMenu.partners') }]} />
      <section className="wrap py-14 lg:py-20">
        <h2 className="text-3xl">{t('w.partners.funders')}</h2>
        <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">{partners.funders.map((p) => <Card key={p.name} p={p} />)}</ul>
        <h2 className="mt-14 text-3xl">{t('w.partners.partners')}</h2>
        <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">{partners.partners.map((p) => <Card key={p.name} p={p} />)}</ul>
      </section>
      <ActBand />
    </>
  );
}

export function Donate() {
  const { t, to } = useLang();
  const [embed, setEmbed] = useState(false);
  return (
    <>
      <PageHero kicker={t('donate.supportMission')} title={t('donate.title')} lead={t('donate.description')} image={site.heroPhotos[2]} crumbs={[{ to: to('/donate'), label: t('nav.donate') }]} />
      <section className="wrap grid gap-10 py-14 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-[2rem] bg-white ring-1 ring-line">
            {embed ? <iframe title={t('donate.title')} src="https://www.zeffy.com/embed/donation-form/support-our-mission-197" className="h-[52rem] w-full" allow="payment" /> : (
              <div className="grid place-items-center gap-5 p-10 text-center">
                <Icon name="heart" className="h-12 w-12 text-clay" />
                <p className="max-w-md text-lg">{t('donate.zeffyNote')}</p>
                <button type="button" onClick={() => setEmbed(true)} className="btn btn-clay text-lg">{t('donate.cta')}<Icon name="arrow" className="flip h-4 w-4" /></button>
                <p className="text-sm text-muted">{t('donate.secureProcessing')}</p>
              </div>
            )}
          </div>
        </div>
        <aside className="space-y-4 lg:col-span-5">
          <div className="rounded-[1.75rem] bg-pine p-7 text-white on-dark">
            <p className="kicker">{t('donate.otherWays')}</p>
            <a href={site.donate.canadahelps} target="_blank" rel="noopener" className="mt-5 flex items-center justify-between gap-3 rounded-2xl bg-white/10 p-4 hover:bg-white/20"><span><span className="block font-bold">{t('donate.canadahelps')}</span><span className="text-sm text-white/70">{t('donate.canadahelpsDesc')}</span></span><Icon name="arrowUp" className="flip h-5 w-5 shrink-0" /></a>
            <a href={`mailto:${site.email}`} className="mt-3 flex items-center justify-between gap-3 rounded-2xl bg-white/10 p-4 hover:bg-white/20"><span><span className="block font-bold">{t('donate.etransfer')}</span><span className="break-all text-sm text-white/70">{site.email}</span></span><Icon name="mail" className="h-5 w-5 shrink-0" /></a>
          </div>
          <div className="rounded-[1.75rem] bg-meadow-soft p-7">
            <p className="font-bold">{t('donate.taxReceipt')}</p>
            <p className="mt-2 text-sm">{t('w.ui.charity')} · <span dir="ltr">{site.charity}</span></p>
            <div className="prose-w mt-4 text-sm text-muted"><p>{t('donate.donationStory2')}</p></div>
          </div>
        </aside>
      </section>
    </>
  );
}

function useSubmit(subject: string) {
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.append('access_key', site.web3formsKey);
    fd.append('subject', subject);
    setState('sending');
    try {
      const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
      const j = await r.json();
      setState(j.success ? 'ok' : 'error');
    } catch { setState('error'); }
  };
  return { state, submit };
}

export function Contact() {
  const { t, to, info } = useLang();
  const { state, submit } = useSubmit(`WORI website: contact (${info.name})`);
  return (
    <>
      <PageHero kicker={t('nav.contact')} title={t('pages.contact.getInTouch')} lead={t('pages.contact.subtitle')} image={site.officePhoto} crumbs={[{ to: to('/contact'), label: t('nav.contact') }]} />
      <section className="wrap grid gap-10 py-14 lg:grid-cols-12 lg:py-20">
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-[1.75rem] bg-white p-7 ring-1 ring-line">
            <p className="kicker">{t('pages.contact.headOffice')}</p>
            <p className="mt-4 flex gap-3 text-lg"><Icon name="pin" className="mt-1 h-5 w-5 shrink-0 text-meadow" /><span dir="ltr" style={{ textAlign: 'start' }}>{site.street}<br />{site.city}, {site.region} {site.postal}</span></p>
            {site.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="mt-3 flex items-center gap-3 text-lg font-bold hover:text-sky"><Icon name="phone" className="h-5 w-5 text-meadow" /><span dir="ltr">{p.display}</span></a>)}
            <a href={`mailto:${site.email}`} className="mt-3 flex items-center gap-3 break-all hover:text-sky"><Icon name="mail" className="h-5 w-5 shrink-0 text-meadow" />{site.email}</a>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.street}, ${site.city}, ${site.region} ${site.postal}`)}`} target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-2 font-semibold underline underline-offset-4">Google Maps<Icon name="arrowUp" className="flip h-4 w-4" /></a>
          </div>
          <Photo src={site.officePhoto} alt="10 Milner Business Court" sizes="(min-width:1024px) 35vw, 100vw" className="aspect-[16/10] w-full rounded-[1.75rem] object-cover" />
          <Link to={to('/booking')} className="btn btn-meadow w-full"><Icon name="calendar" className="h-4 w-4" />{t('w.ui.book')}</Link>
        </div>
        <div className="lg:col-span-7">
          <div className="rounded-[2rem] bg-white p-6 ring-1 ring-line sm:p-10">
            <h2 className="text-3xl">{t('pages.contact.scheduleConsultation')}</h2>
            {state === 'ok' ? <p role="status" className="mt-6 rounded-2xl bg-meadow-soft p-6 text-lg">{t('pages.contact.requestSubmittedDesc')}</p> : (
              <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-semibold">{t('form.fullName')} *<input required name="name" className="field" autoComplete="name" /></label>
                <label className="text-sm font-semibold">{t('form.email')} *<input required type="email" name="email" className="field" autoComplete="email" dir="ltr" /></label>
                <label className="text-sm font-semibold">{t('form.phone')}<input type="tel" name="phone" className="field" autoComplete="tel" dir="ltr" /></label>
                <label className="text-sm font-semibold">{t('form.preferredLanguage')}
                  <select name="preferred_language" className="field" defaultValue={info.name}>{LANGS.map((l) => <option key={l.code} value={l.name}>{l.name}</option>)}</select>
                </label>
                <label className="text-sm font-semibold sm:col-span-2">{t('form.serviceNeeded')}
                  <select name="service" className="field" defaultValue=""><option value="">{t('form.selectService')}</option>{services.map((s) => <option key={s.id} value={s.id}>{t(s.nameKey)}</option>)}</select>
                </label>
                <label className="text-sm font-semibold sm:col-span-2">{t('form.message')} *<textarea required name="message" rows={5} className="field" /></label>
                <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden />
                {state === 'error' && <p role="alert" className="rounded-xl bg-clay/10 p-4 text-clay-deep sm:col-span-2">{t('common.error')}</p>}
                <div className="sm:col-span-2"><button type="submit" disabled={state === 'sending'} className="btn btn-pine disabled:opacity-60">{state === 'sending' ? t('common.loading') : t('form.send')}<Icon name="arrow" className="flip h-4 w-4" /></button></div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export function Volunteer() {
  const { t, to, info } = useLang();
  const { state, submit } = useSubmit(`WORI website: volunteer application (${info.name})`);
  const avail = ['weekdaysDay', 'weekdaysEvening', 'weekends', 'flexible', 'eventsOnly'];
  return (
    <>
      <PageHero kicker={t('nav.volunteer')} title={t('pages.volunteer.application')} lead={t('pages.volunteer.applicationDesc')} image={albums[1].photos[0]} crumbs={[{ to: to('/volunteer'), label: t('nav.volunteer') }]} />
      <section className="wrap max-w-4xl py-14 lg:py-20">
        <div className="rounded-[2rem] bg-white p-6 ring-1 ring-line sm:p-10">
          {state === 'ok' ? <div role="status" className="rounded-2xl bg-meadow-soft p-6"><p className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>{t('pages.volunteer.applicationSubmitted')}</p><p className="mt-2">{t('pages.volunteer.thankYou')}</p></div> : (
            <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
              <h2 className="text-2xl sm:col-span-2">{t('pages.volunteer.personalInfo')}</h2>
              <label className="text-sm font-semibold">{t('form.fullName')} *<input required name="name" className="field" autoComplete="name" /></label>
              <label className="text-sm font-semibold">{t('form.email')} *<input required type="email" name="email" className="field" dir="ltr" /></label>
              <label className="text-sm font-semibold">{t('form.phone')}<input type="tel" name="phone" className="field" dir="ltr" /></label>
              <label className="text-sm font-semibold">{t('pages.volunteer.availability')}
                <select name="availability" className="field">{avail.map((a) => <option key={a} value={a}>{t(`pages.volunteer.${a}`)}</option>)}</select>
              </label>
              <fieldset className="sm:col-span-2">
                <legend className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>{t('pages.volunteer.programInterest')}</legend>
                <p className="mt-1 text-sm text-muted">{t('pages.volunteer.step2Desc')}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {services.map((s) => <label key={s.id} className="cursor-pointer rounded-full bg-paper px-4 py-2 text-sm font-semibold ring-1 ring-line has-[:checked]:bg-meadow has-[:checked]:ring-meadow"><input type="checkbox" name="programs[]" value={s.id} className="sr-only" />{t(s.nameKey)}</label>)}
                </div>
              </fieldset>
              <label className="text-sm font-semibold sm:col-span-2">{t('pages.volunteer.relevantExperience')}<textarea name="experience" rows={4} className="field" placeholder={t('pages.volunteer.experiencePlaceholder')} /></label>
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden />
              {state === 'error' && <p role="alert" className="rounded-xl bg-clay/10 p-4 text-clay-deep sm:col-span-2">{t('pages.volunteer.submissionFailed')}</p>}
              <div className="sm:col-span-2"><button type="submit" disabled={state === 'sending'} className="btn btn-meadow disabled:opacity-60">{state === 'sending' ? t('pages.volunteer.sending') : t('pages.volunteer.submitApplication')}</button></div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}

export function Booking() {
  const { t, to } = useLang();
  return (
    <>
      <PageHero kicker={t('booking.bookConsultation')} title={t('booking.title')} lead={t('booking.subtitle')} crumbs={[{ to: to('/booking'), label: t('w.ui.book') }]} />
      <section className="wrap max-w-4xl py-14 lg:py-20">
        <div className="rounded-[2rem] bg-white p-8 ring-1 ring-line sm:p-12">
          <p className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>{t('booking.dearClients')}</p>
          <p className="mt-4 text-lg text-muted">{t('booking.dearClientsDesc')}</p>
          <a href={site.booking} target="_blank" rel="noopener" className="btn btn-meadow mt-8 text-lg"><Icon name="calendar" className="h-5 w-5" />{t('booking.bookNow')}<Icon name="arrowUp" className="flip h-4 w-4" /></a>
          <p className="mt-4 text-sm text-muted">{t('booking.redirectNotice')}</p>
          <div className="mt-10 grid gap-3 border-t border-line pt-8 sm:grid-cols-2">
            {site.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="flex items-center gap-3 rounded-2xl bg-paper p-4 font-bold"><Icon name="phone" className="h-5 w-5 text-meadow" /><span dir="ltr">{p.display}</span></a>)}
          </div>
        </div>
      </section>
    </>
  );
}

export function Help() {
  const { t, to } = useLang();
  const lines = [
    { n: '911', k: 'w.help.emergency', tel: '911', strong: true },
    { n: '988', k: 'w.help.suicide', tel: '988' },
    { n: '211', k: 'w.help.211', tel: '211', url: 'https://211ontario.ca/' },
    { n: '1-800-668-6868', k: 'w.help.kids', tel: '18006686868' },
    { n: '1-866-863-0511', k: 'w.help.women', tel: '18668630511' },
    { n: site.phones[0].display, k: 'w.help.worI', tel: site.phones[0].tel },
  ];
  return (
    <>
      <PageHero kicker={t('newsMenu.crisisCenter')} title={t('w.help.title')} lead={t('w.help.lead')} crumbs={[{ to: to('/crisis-center'), label: t('w.ui.getHelp') }]} />
      <section className="wrap max-w-5xl py-14 lg:py-20">
        <ul className="grid gap-4 sm:grid-cols-2">
          {lines.map((l) => (
            <li key={l.n}>
              <a href={`tel:${l.tel}`} className={`lift flex items-center gap-5 rounded-[1.75rem] p-6 ring-1 ${l.strong ? 'bg-clay text-white ring-clay' : 'bg-white ring-line'}`}>
                <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${l.strong ? 'bg-white/20' : 'bg-meadow-soft'}`}><Icon name="phone" className="h-6 w-6" /></span>
                <span><span className="block text-2xl font-bold" dir="ltr" style={{ textAlign: 'start' }}>{l.n}</span><span className={l.strong ? 'text-white/90' : 'text-muted'}>{t(l.k)}</span></span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-8 rounded-2xl bg-sand p-5 font-semibold">{t('w.help.notEmergency')}</p>
      </section>
    </>
  );
}

/** Accessibility, privacy, terms: rendered from the translated text, in order. */
export function Legal({ k }: { k: 'accessibility' | 'privacy' | 'terms' }) {
  const { t, tv, to } = useLang();
  const d = tv<Record<string, string>>(`pages.${k}`) || {};
  const entries = Object.entries(d).filter(([key, v]) => typeof v === 'string' && !['title', 'subtitle'].includes(key));
  return (
    <>
      <PageHero title={d.title || ''} lead={d.subtitle} crumbs={[{ to: to(`/${k}`), label: d.title || k }]} />
      <section className="wrap max-w-3xl py-14 lg:py-20">
        <div className="space-y-4 text-lg leading-relaxed">
          {entries.map(([key, v]) => /Item\d+$/.test(key)
            ? <p key={key} className="flex gap-3 text-muted"><span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-meadow" />{v}</p>
            : key === 'lastUpdated' ? <p key={key} className="text-sm text-muted">{v}</p>
            : v.length < 80 ? <h2 key={key} className="pt-6 text-2xl">{v}</h2>
            : <p key={key} className="text-muted">{v}</p>)}
        </div>
        <p className="mt-10 text-muted">{t('nav.contact')}: <a href={`mailto:${site.email}`} className="font-semibold underline">{site.email}</a></p>
      </section>
    </>
  );
}
