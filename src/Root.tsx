import { Route, Routes } from 'react-router-dom';
import { CODES } from './lib/i18n';
import { Header, Footer } from './components/Chrome';
import { HeadSync, useReveal } from './components/Bits';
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
  return (
    <>
      <HeadSync />
      <Header />
      <main id="main">
        <Routes>
          {PAGES.flatMap(([p, el]) => CODES.map((l) => <Route key={l + p} path={l === 'en' ? p || '/' : `/${l}${p}`} element={el} />))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
