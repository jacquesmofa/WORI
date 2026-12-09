import data from '../content/data.json';

export const { site, services, albums, team, board, volunteers, partners, stories, report } = data;
export type Service = (typeof services)[number];

/**
 * Every page: English address + how to build its title and description from the language files
 * (keys are looked up in the visitor's language; English is the fallback).
 */
export type PageDef = { path: string; title: string; desc: string; image?: string; kind?: string };
const ORG = 'WORI';
export const PAGES: PageDef[] = [
  { path: '/', title: 'hero.title', desc: 'w.home.lead', image: site.heroPhotos[0] },
  { path: '/about', title: 'nav.about', desc: 'w.about.p1' },
  { path: '/about/mission', title: 'pages.mission.title', desc: 'booking.vision.mission' },
  { path: '/about/executive-director', title: 'w.about.edTitle', desc: 'w.about.ed2', image: team[0].photo },
  { path: '/about/board', title: 'aboutMenu.boardManagement', desc: 'w.about.reportSource' },
  { path: '/about/annual-reports', title: 'w.report.title', desc: 'w.report.lead', image: report.cover },
  { path: '/services', title: 'programs.sectionTitle', desc: 'w.home.lead' },
  ...services.map((s) => ({ path: `/services/${s.id}`, title: s.nameKey, desc: `pages.services.common.${s.id}.heroSubtitle`, image: s.images[0], kind: 'service' })),
  { path: '/events', title: 'w.ui.newsEvents', desc: 'w.home.galleryLead', image: albums[0].photos[0] },
  { path: '/partners', title: 'newsMenu.partners', desc: 'w.partners.lead' },
  { path: '/donate', title: 'donate.title', desc: 'donate.description' },
  { path: '/volunteer', title: 'nav.volunteer', desc: 'pages.volunteer.applicationDesc' },
  { path: '/booking', title: 'booking.title', desc: 'booking.dearClientsDesc' },
  { path: '/contact', title: 'nav.contact', desc: 'pages.contact.subtitle', image: site.officePhoto },
  { path: '/crisis-center', title: 'w.help.title', desc: 'w.help.lead' },
  { path: '/accessibility', title: 'pages.accessibility.title', desc: 'pages.accessibility.subtitle' },
  { path: '/privacy', title: 'pages.privacy.title', desc: 'pages.privacy.subtitle' },
  { path: '/terms', title: 'pages.terms.title', desc: 'pages.terms.subtitle' },
];
export const pageFor = (base: string) => PAGES.find((p) => p.path === base);
export const titleOf = (t: (k: string) => string, p?: PageDef) => (p ? (p.path === '/' ? `${ORG} | ${t(p.title)}` : `${t(p.title)} | ${ORG}`) : `404 | ${ORG}`);
export const descOf = (t: (k: string) => string, p?: PageDef) => {
  const d = p ? t(p.desc) : '';
  return d.length > 160 ? d.slice(0, 157).replace(/\s+\S*$/, '') + '…' : d;
};

export const money = (n: number, locale: string) => new Intl.NumberFormat(locale, { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 }).format(n);
export const num = (n: number, locale: string) => new Intl.NumberFormat(locale).format(n);
