import { Link } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import { services } from '../lib/content';
import Icon from '../components/Icon';

export default function NotFound() {
  const { t, to } = useLang();
  return (
    <section className="wrap py-24 lg:py-32">
      <p className="text-8xl text-meadow" style={{ fontFamily: 'var(--font-display)' }}>404</p>
      <h1 className="mt-4 text-4xl">{t('common.error')}</h1>
      <Link to={to('/')} className="btn btn-pine mt-8">{t('common.returnHome')}<Icon name="arrow" className="flip h-4 w-4" /></Link>
      <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{services.map((s) => <li key={s.id}><Link to={to(`/services/${s.id}`)} className="block rounded-2xl bg-white p-5 font-bold ring-1 ring-line hover:ring-pine">{t(s.nameKey)}</Link></li>)}</ul>
    </section>
  );
}
