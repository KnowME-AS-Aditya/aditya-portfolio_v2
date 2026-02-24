// App.tsx — Add noise overlay
import React, { useEffect, useState } from 'react';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Experience from './components/Experience/Experience';
import Contact from './components/Contact/Contact';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import SocialBar from './components/Sidebars/SocialBar';
import EmailBar from './components/Sidebars/EmailBar';
import { useParallaxSections } from './components/parallax_hook/parallax_impl';
import LoadingSplash from './components/LoadingSplash/LoadingSplash';
import { initScrollTriggerOnDemand } from './utils/deferredGsap';


const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(() => {
  if (typeof window === 'undefined') return false;
  
  const isMobile = window.innerWidth <= 768;
  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  
  // Disable splash on mobile (Lighthouse optimization)
  return !isMobile && !prefersReducedMotion;
});
useEffect(() => {
  if (!showSplash) {
    initScrollTriggerOnDemand();
  }
}, [showSplash]);

  useParallaxSections(!showSplash);

  if (showSplash) {
    return <LoadingSplash onDone={() => setShowSplash(false)} duration={3400} />;
  }

  return (
    <div className="app-root">
      {/* === NOISE TEXTURE OVERLAY === */}
      <div className="noise-overlay" aria-hidden="true" />
      
      <Header />
      <SocialBar />
      <EmailBar />
      <main className="parallax-root">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />

      <style>{`
        /* === NOISE TEXTURE === */
        .noise-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          pointer-events: none;
          opacity: 0.035;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
          background-repeat: repeat;
          background-size: 128px 128px;
        }

        /* Reduce motion: disable noise animation if any */
        @media (prefers-reduced-motion: reduce) {
          .noise-overlay {
            opacity: 0.02;
          }
        }
      `}</style>
    </div>
  );
};

export default App;