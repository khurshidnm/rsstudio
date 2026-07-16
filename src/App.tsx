import { LanguageProvider } from './i18n/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustStrip } from './components/TrustStrip';
import { About } from './components/About';
import { Equipment } from './components/Equipment';
import { Pricing } from './components/Pricing';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <LanguageProvider>
      <Navbar />
      <Hero />
      <TrustStrip />
      <About />
      <Equipment />
      <Pricing />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
    </LanguageProvider>
  );
}

export default App;
