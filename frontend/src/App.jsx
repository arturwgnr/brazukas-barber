import Header from './sections/Header';
import Hero from './sections/Hero';
import InfoStrip from './sections/InfoStrip';
import Services from './sections/Services';
import Experience from './sections/Experience';
import Team from './sections/Team';
import Inside from './sections/Inside';
import Gallery from './sections/Gallery';
import Reviews from './sections/Reviews';
import Visit from './sections/Visit';
import FinalCta from './sections/FinalCta';
import Footer from './sections/Footer';
import Marquee from './components/Marquee';
import MobileBar from './components/MobileBar';
import { useLang } from './hooks/useLang';
import { useReveal } from './hooks/useReveal';

export default function App() {
  const { t } = useLang();
  useReveal();

  return (
    <>
      <a href="#main" className="skip-link">{t('nav.skip')}</a>
      <Header />
      <main id="main">
        <Hero />
        <InfoStrip />
        <Marquee />
        <Services />
        <Experience />
        <Team />
        <Inside />
        <Gallery />
        <Reviews />
        <Visit />
        <FinalCta />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
