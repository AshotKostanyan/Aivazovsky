import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Eyebrow, SplitHeadline, CTA } from './Primitives';
import { useLanguage } from '../i18n';

export default function Hero() {
  const ref = useRef(null);
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 900], [0, 240]);
  const bgScale = useTransform(scrollY, [0, 900], [1.12, 1.3]);
  const contentY = useTransform(scrollY, [0, 700], [0, 120]);
  const fade = useTransform(scrollY, [0, 600], [1, 0]);
  const { t, lang } = useLanguage();

  return (
    <section id="top" ref={ref} className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      {/* painting */}
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0 will-change-transform">
        <img src="assets/ninth-wave.jpg" alt="Aivazovsky — The Ninth Wave"
          className="h-full w-full object-cover object-center" />
      </motion.div>

      {/* tonal grade toward navy so type reads + brand colour wash */}
      <div className="absolute inset-0 bg-gradient-to-b from-abyss/55 via-abyss/25 to-abyss"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-abyss/70 via-transparent to-abyss/40"></div>
      <div className="absolute inset-0 mix-blend-soft-light" style={{ background: "radial-gradient(120% 80% at 70% 30%, rgba(131,200,184,.25), transparent 60%)" }}></div>

      {/* caustic shimmer light moving over the water */}
      <div className="drift absolute -inset-10 mix-blend-screen opacity-40"
        style={{ background: "radial-gradient(40% 30% at 30% 70%, rgba(230,205,146,.20), transparent 70%)" }}></div>

      {/* content */}
      <motion.div style={{ y: contentY, opacity: fade }}
        className="relative z-10 mx-auto flex h-full max-w-[1280px] flex-col justify-center px-6 lg:px-10">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 1 }}>
          <Eyebrow className="mb-7">{t.hero.eyebrow}</Eyebrow>
        </motion.div>

        <h1 className={`font-display text-pearl ${
          lang === 'hy'
            ? "text-[8.5vw] leading-[1.4] sm:text-[4.5rem] lg:text-[4.5rem]"
            : "text-[15vw] leading-[0.9] sm:text-7xl lg:text-[6.4rem]"
        }`}>
          <SplitHeadline text={t.hero.h1a} delay={0.5} className="block font-light" />
          <span className="block">
            {t.hero.h1of && <span className="font-script text-gold2 text-[1.15em] leading-none">{t.hero.h1of}</span>}
            <SplitHeadline text={t.hero.h1b} delay={0.85} className="italic font-medium" wordClass="gold-sheen" />
          </span>
        </h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 1 }}
          className="mt-8 max-w-xl text-base leading-relaxed text-pearl/75 sm:text-lg">
          {t.hero.sub}
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.55, duration: 1 }}
          className="mt-11 flex flex-wrap items-center gap-4">
          <CTA href="#reserve" solid>{t.hero.cta1}</CTA>
          <CTA href="#menu">{t.hero.cta2}</CTA>
        </motion.div>
      </motion.div>

      {/* scroll cue */}
      <motion.div style={{ opacity: fade }}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2">
        <span className="text-[10px] uppercase tracking-luxe text-pearl/55">{t.hero.scroll}</span>
        <div className="h-12 w-px overflow-hidden bg-pearl/20">
          <div className="h-4 w-px bg-gold" style={{ animation: "scrollcue 2s ease-in-out infinite" }}></div>
        </div>
      </motion.div>
    </section>
  );
}
