import { useEffect, useRef, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { CODES } from './lib/i18n';
import { Header, Footer } from './components/Chrome';
import { HeadSync, useReveal, ScrollProgress } from './components/Bits';
import Home from './pages/Home';
import { About, Mission, Director, Board, Team, Reports, Awards, Funders, Partners } from './pages/About';
import { Programs, Program } from './pages/Programs';
import { Events, AlbumPage, News, Donate, Contact, Volunteer, Booking, Help, Legal } from './pages/Other';
import NotFound from './pages/NotFound';

const PAGES: [string, React.ReactNode][] = [
  ['', <Home />], ['/about', <About />], ['/about/mission', <Mission />], ['/about/executive-director', <Director />], ['/about/board', <Board />],
  ['/about/team', <Team />], ['/about/annual-reports', <Reports />], ['/about/awards', <Awards />], ['/about/funders', <Funders />], ['/about/partners', <Partners />],
  ['/services', <Programs />], ['/services/:id', <Program />], ['/events', <Events />], ['/events/:id', <AlbumPage />], ['/news', <News />],
  ['/donate', <Donate />], ['/volunteer', <Volunteer />], ['/booking', <Booking />], ['/contact', <Contact />], ['/help', <Help />],
  ['/accessibility', <Legal k="accessibility" />], ['/privacy', <Legal k="privacy" />], ['/terms', <Legal k="terms" />],
];

export default function Root() {
  useReveal();
  // After the first page, each new page fades in (the first one is already on screen from the prerendered HTML).
  const { pathname } = useLocation();
  const first = useRef(pathname);
  const [moved, setMoved] = useState(false);
  useEffect(() => { if (pathname !== first.current) setMoved(true); }, [pathname]);
  return (
    <>
      <HeadSync />
      <ScrollProgress />
      <Header />
      <main id="main" key={moved ? pathname : undefined} className={moved ? 'page-in' : undefined}>
        <Routes>
          {PAGES.flatMap(([p, el]) => CODES.map((l) => <Route key={l + p} path={l === 'en' ? p || '/' : `/${l}${p}`} element={el} />))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
