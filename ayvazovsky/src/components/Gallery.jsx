import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Eyebrow, Reveal } from './Primitives';
import { useLanguage } from '../i18n';

export default function Gallery() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["2%", "-12%"]);
  const { t } = useLanguage();
  
  const shots = [
    "assets/taste-of-armenia.jpg",
    "assets/special-menu.png",
    "assets/champagne.png",
    "assets/dinner-candles.png",
  ];

  return (
    <section id="gallery" ref={ref} className="relative overflow-hidden bg-abyss py-24">
      <div className="mx-auto mb-12 max-w-[1280px] px-6 lg:px-10">
        <Reveal><Eyebrow className="mb-5">{t.gallery.eyebrow}</Eyebrow></Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-3xl font-light text-pearl sm:text-4xl">
            {t.gallery.h}<span className="italic text-gold2">{t.gallery.ha}</span>
          </h2>
        </Reveal>
      </div>
      <motion.div style={{ x }} className="flex gap-5 px-6 lg:px-10">
        {shots.concat(shots).map((s, i) => (
          <figure key={i} className="lift relative h-[300px] w-[230px] shrink-0 overflow-hidden rounded-[3px] ring-1 ring-gold/15 sm:h-[380px] sm:w-[300px]">
            <img src={s} alt="" className="h-full w-full object-cover transition-transform duration-1000 hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-abyss/60 to-transparent"></div>
          </figure>
        ))}
      </motion.div>
    </section>
  );
}
