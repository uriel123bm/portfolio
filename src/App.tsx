import { Providers, useLang } from './i18n';
import { useScrollReveal } from './hooks/useScrollReveal';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { Intro } from './components/Intro';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { Projects } from './components/Projects';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import './styles/global.css';

function Page() {
  const { t } = useLang();
  useSmoothScroll();
  useScrollReveal();

  return (
    <>
      <Intro />
      <a className="skip" href="#main">
        {t.nav.skip}
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Providers>
      <Page />
    </Providers>
  );
}
