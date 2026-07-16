import { useState } from 'react';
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
import { BookingModal } from './components/BookingModal';

function App() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <LanguageProvider>
      <Navbar onBookClick={() => setBookingOpen(true)} />
      <Hero />
      <TrustStrip />
      <About />
      <Equipment />
      <Pricing />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </LanguageProvider>
  );
}

export default App;
