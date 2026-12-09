import { Route, Routes } from 'react-router-dom';
import { CODES } from './lib/i18n';
import { Header, Footer } from './components/Chrome';
import { HeadSync, useReveal } from './components/Bits';
import Home from './pages/Home';
import { About, Mission, Director, Board, Report } from './pages/About';
import { Programs, Program } from './pages/Programs';
import { Events, Partners, Donate, Contact, Volunteer, Booking, Help, Legal } from './pages/Other';
import NotFound from './pages/NotFound';

const PAGES: [string, React.ReactNode][] = [
  ['', <Home />], ['/about', <About />], ['/about/mission', <Mission />], ['/about/executive-director', <Director />], ['/about/board', <Board />],
  ['/about/annual-reports', <Report />], ['/services', <Programs />], ['/services/:id', <Program />], ['/events', <Events />], ['/partners', <Partners />],
  ['/donate', <Donate />], ['/volunteer', <Volunteer />], ['/booking', <Booking />], ['/contact', <Contact />], ['/crisis-center', <Help />],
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
