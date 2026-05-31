import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eyebrow, Reveal } from './Primitives';
import { useLanguage } from '../i18n';

export default function Reserve() {
  const [done, setDone] = useState(false);
  const { t } = useLanguage();
  const field = "w-full bg-transparent border-b border-gold/25 py-3 text-pearl placeholder-pearl/40 focus:border-gold focus:outline-none transition-colors";

  return (
    <section id="reserve" className="relative overflow-hidden bg-deep py-28 lg:py-36">
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <img src="assets/ninth-wave.jpg" alt="" className="drift h-full w-full object-cover" />
      </div>
      <div className="relative mx-auto grid max-w-[1100px] grid-cols-1 gap-16 px-6 lg:grid-cols-2 lg:px-10">
        <div>
          <Reveal><Eyebrow className="mb-6">{t.reserve.eyebrow}</Eyebrow></Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-4xl font-light leading-tight text-pearl sm:text-5xl lg:text-[3.4rem]">
              {t.reserve.h}<span className="italic text-gold2">{t.reserve.ha}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-pearl/65">
              {t.reserve.sub}
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-10 space-y-4">
              {t.reserve.info.map(([k, v]) => (
                <div key={k} className="flex items-baseline gap-5">
                  <span className="w-16 shrink-0 text-[10px] uppercase tracking-wide2 text-gold">{k}</span>
                  <span className="whitespace-nowrap font-display text-lg text-pearl">{v}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form onSubmit={(e) => { e.preventDefault(); setDone(true); }}
            className="rounded-[4px] border border-gold/20 bg-abyss/50 p-8 backdrop-blur-sm lg:p-10">
            <AnimatePresence mode="wait">
              {done ? (
                <motion.div key="ok" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
                  className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
                  <div className="font-script text-5xl text-gold2">{t.reserve.thanks}</div>
                  <p className="mt-4 max-w-xs text-sm text-pearl/70">{t.reserve.thanksT}</p>
                  <button onClick={() => setDone(false)} className="mt-7 text-[11px] uppercase tracking-wide2 text-foam hover:text-gold">{t.reserve.again} →</button>
                </motion.div>
              ) : (
                <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-7">
                  <div className="grid grid-cols-2 gap-6">
                    <input className={field} placeholder={t.reserve.name} required />
                    <input className={field} placeholder={t.reserve.phone} required />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <input className={field} type="date" required />
                    <select className={field + " appearance-none"} required defaultValue="2">
                      {[2,3,4,5,6,8,10].map(n => <option key={n} value={n} className="bg-deep">{n} {t.reserve.guests}</option>)}
                    </select>
                  </div>
                  <input className={field} type="time" defaultValue="19:30" required />
                  <textarea className={field + " resize-none"} rows="2" placeholder={t.reserve.occasion}></textarea>
                  <button type="submit" className="group relative w-full overflow-hidden rounded-full bg-gold py-4 text-[12px] uppercase tracking-wide2 text-abyss">
                    <span className="relative z-10">{t.reserve.submit}</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
