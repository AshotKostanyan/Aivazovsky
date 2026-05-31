import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WaveDivider } from './components/Primitives';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Concept from './components/Concept';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Reserve from './components/Reserve';
import Footer from './components/Footer';
import { LanguageProvider } from './i18n';

function MenuLightbox({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-abyss/90 p-4 backdrop-blur-md sm:p-10">
          <motion.div
            key="menubox"
            initial={{ scale: 0.92, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.92, y: 30 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] overflow-auto rounded-[4px] ring-1 ring-gold/30">
            <img src="assets/full-menu.jpg" alt="Aivazovsky full menu" className="w-full max-w-[760px]" />
          </motion.div>
          <button onClick={onClose}
            className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-pearl transition-colors hover:bg-gold hover:text-abyss">✕</button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <LanguageProvider>
      <Nav />
      <main>
        <Hero />
        <WaveDivider from="#050f1a" to="#0a1f33" />
        <Concept />
        <Menu onOpenMenu={() => setMenuOpen(true)} />
        <Gallery />
        <WaveDivider from="#050f1a" to="#0a1f33" flip />
        <Reserve />
        <Footer />
      </main>
      <MenuLightbox open={menuOpen} onClose={() => setMenuOpen(false)} />
    </LanguageProvider>
  );
}
