import { useCallback, useState } from 'react';
import Box from '@mui/material/Box';
import About from './components/About.jsx';
import BeforeAfter from './components/BeforeAfter.jsx';
import Cases from './components/Cases.jsx';
import Clients from './components/Clients.jsx';
import Contact from './components/Contact.jsx';
import CtaBand from './components/CtaBand.jsx';
import Faq from './components/Faq.jsx';
import Footer from './components/Footer.jsx';
import Gallery from './components/Gallery.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Pillars from './components/Pillars.jsx';
import PrivacyDialog from './components/PrivacyDialog.jsx';
import Process from './components/Process.jsx';
import Services from './components/Services.jsx';
import WhatsAppFab from './components/WhatsAppFab.jsx';
import WhyMaintenance from './components/WhyMaintenance.jsx';
import { brand } from './theme.js';

export default function App() {
  // `preset` es un objeto nuevo en cada clic para que repetir el mismo servicio vuelva a aplicarlo.
  const [preset, setPreset] = useState(null);
  const [galleryRequest, setGalleryRequest] = useState(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const quote = useCallback((service) => setPreset({ service }), []);
  const showGallery = useCallback((category) => setGalleryRequest({ category }), []);
  const openPrivacy = useCallback(() => setPrivacyOpen(true), []);

  return (
    <>
      <Box
        component="a"
        href="#contenido"
        sx={{
          position: 'absolute',
          left: 16,
          top: -80,
          zIndex: (t) => t.zIndex.tooltip + 1,
          bgcolor: brand.violet,
          color: '#fff',
          px: 2.5,
          py: 1.25,
          borderRadius: 999,
          fontWeight: 600,
          textDecoration: 'none',
          '&:focus': { top: 12 },
        }}
      >
        Saltar al contenido
      </Box>

      <Header />

      <main id="contenido">
        <Hero />
        <About />
        <Pillars />
        <Services onQuote={quote} onShowGallery={showGallery} />
        <BeforeAfter onQuote={quote} />
        <Gallery initialCategory={galleryRequest?.category} />
        <WhyMaintenance />
        <Cases />
        <Process />
        <Clients />
        <CtaBand />
        <Faq />
        <Contact preset={preset} onOpenPrivacy={openPrivacy} />
      </main>

      <Footer onOpenPrivacy={openPrivacy} />
      <WhatsAppFab />
      <PrivacyDialog open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </>
  );
}
