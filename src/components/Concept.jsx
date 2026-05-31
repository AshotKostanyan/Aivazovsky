import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Eyebrow, Reveal } from './Primitives';
import { useLanguage } from '../i18n';

export default function Concept() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yA = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const yB = useTransform(scrollYProgress, [0, 1], [-40, 80]);
  const { t } = useLanguage();

  return (
    <section id="concept" ref={ref} className="relative overflow-hidden bg-abyss py-28 lg:py-40">
      {/* faint wave-texture watermark from the painting */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
        <img src="assets/ninth-wave.jpg" alt="" className="drift h-full w-full object-cover" />
      </div>

      <div className="relative mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2 lg:px-10">
        {/* overlapping image stack */}
        <div className="relative order-2 h-[460px] sm:h-[560px] lg:order-1">
          <motion.figure style={{ y: yA }}
            className="lift absolute left-0 top-0 h-[74%] w-[64%] overflow-hidden rounded-[2px] shadow-2xl shadow-black/50 ring-1 ring-gold/20">
            <img src="assets/dinner-candles.png" alt="Candlelit table at Aivazovsky"
              className="h-full w-full object-cover" />
          </motion.figure>
          <motion.figure style={{ y: yB }}
            className="lift absolute bottom-0 right-0 h-[64%] w-[58%] overflow-hidden rounded-[2px] shadow-2xl shadow-black/60 ring-1 ring-gold/25">
            <img src="assets/champagne.png" alt="Champagne service"
              className="h-full w-full object-cover" />
          </motion.figure>
          {/* gold frame accent */}
          <div className="pointer-events-none absolute right-6 top-6 h-24 w-24 border-r border-t border-gold/50"></div>
          <div className="pointer-events-none absolute bottom-2 left-2 h-24 w-24 border-b border-l border-gold/50"></div>
        </div>

        {/* text */}
        <div className="order-1 lg:order-2">
          <Reveal><Eyebrow className="mb-7">{t.concept.eyebrow}</Eyebrow></Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-4xl font-light leading-tight text-pearl sm:text-5xl lg:text-[3.4rem]">
              {t.concept.h}<span className="italic text-gold2">{t.concept.ha}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-7 max-w-md text-[15px] leading-relaxed text-pearl/70 sm:text-base">
              {t.concept.p1}
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-pearl/70 sm:text-base">
              {t.concept.p2}
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-gold/15 pt-8">
              {t.concept.stats.map(([k, v]) => (
                <div key={k}>
                  <div className="text-[10px] uppercase tracking-wide2 text-gold">{k}</div>
                  <div className="mt-2 font-display text-lg text-pearl">{v}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
