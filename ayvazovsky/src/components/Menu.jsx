import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Eyebrow, Reveal } from './Primitives';
import { useLanguage } from '../i18n';

function RippleCard({ item, large, viewText }) {
  const [ripples, setRipples] = useState([]);
  const [glow, setGlow] = useState({ x: 50, y: 50, on: false });
  const last = useRef(0);
  const box = useRef(null);

  const onMove = (e) => {
    const r = box.current.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    setGlow({ x: (x / r.width) * 100, y: (y / r.height) * 100, on: true });
    const now = Date.now();
    if (now - last.current > 130) {
      last.current = now;
      const id = now + Math.random();
      const size = Math.max(r.width, r.height) * 1.4;
      setRipples((p) => [...p.slice(-5), { id, x, y, size }]);
      setTimeout(() => setRipples((p) => p.filter((q) => q.id !== id)), 900);
    }
  };

  return (
    <motion.article
      ref={box}
      onMouseMove={onMove}
      onMouseLeave={() => setGlow((g) => ({ ...g, on: false }))}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative cursor-pointer overflow-hidden rounded-[3px] ring-1 ring-gold/15
        bg-tide/40 min-h-[260px] ${large ? "lg:col-span-2 lg:row-span-2" : ""}`}
    >
      {/* photo or tonal field */}
      {item.img ? (
        <>
          <img src={item.img} alt={item.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/45 to-abyss/10"></div>
        </>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-tide/60 to-deep"></div>
      )}

      {/* foam glow following cursor */}
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(220px circle at ${glow.x}% ${glow.y}%, rgba(131,200,184,.28), transparent 60%)` }} />

      {/* ripple rings */}
      <div className="pointer-events-none absolute inset-0">
        {ripples.map((r) => (
          <span key={r.id} className="ripple-ring"
            style={{ left: r.x, top: r.y, width: r.size, height: r.size }} />
        ))}
      </div>

      {/* content */}
      <div className="relative z-10 flex h-full flex-col justify-end p-7 lg:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-[10px] uppercase tracking-wide2 text-foam">{item.kicker || item.k}</div>
            <h3 className={`mt-2 font-display font-light leading-tight text-pearl ${large ? "text-3xl lg:text-[2.6rem]" : "text-2xl"}`}>
              {item.title || item.t}
            </h3>
          </div>
          <div className="shrink-0 text-right">
            <div className="whitespace-nowrap font-display text-xl text-gold2">{item.price || item.p}</div>
            {item.unit && <div className="text-[10px] uppercase tracking-wide2 text-pearl/50">{item.unit}</div>}
          </div>
        </div>

        <div className="mt-4 max-h-0 overflow-hidden opacity-0 transition-all duration-500 group-hover:max-h-32 group-hover:opacity-100">
          <p className="text-[13px] leading-relaxed text-pearl/75">{item.desc || item.d}</p>
          <div className="mt-4 flex items-center gap-2 text-[11px] uppercase tracking-wide2 text-gold">
            {viewText} <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
          </div>
        </div>

        <div className="mt-5 h-px w-10 bg-gold/50 transition-all duration-500 group-hover:w-full"></div>
      </div>
    </motion.article>
  );
}

export default function Menu({ onOpenMenu }) {
  const { t } = useLanguage();
  
  const items = t.menu.items.map((it, i) => {
    let img = null;
    if (i === 0) img = "assets/dinner-candles.png";
    else if (i === 1) img = "assets/breakfast.jpg";
    else if (i === 2) img = "assets/fish-sturgeon.png";
    else if (i === 3) img = "assets/taste-of-armenia.jpg";
    else if (i === 4) img = "assets/special-menu.png";
    else if (i === 5) img = "assets/sweets.png";
    return { ...it, img };
  });

  return (
    <section id="menu" className="relative bg-deep py-28 lg:py-36">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="mb-16 flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <Reveal><Eyebrow className="mb-6">{t.menu.eyebrow}</Eyebrow></Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display text-4xl font-light leading-tight text-pearl sm:text-5xl lg:text-[3.6rem]">
                {t.menu.h}<span className="italic text-gold2">{t.menu.ha}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-pearl/65">
                {t.menu.sub}
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <button onClick={onOpenMenu} className="group flex items-center gap-3 text-[12px] uppercase tracking-wide2 text-pearl/80 hover:text-gold">
              <span className="border-b border-gold/40 pb-1 transition-colors group-hover:border-gold">{t.menu.full}</span>
              <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
            </button>
          </Reveal>
        </div>

        <div className="grid auto-rows-[260px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <RippleCard key={i} item={it} large={i === 0} viewText={t.menu.view} />
          ))}
        </div>
      </div>
    </section>
  );
}
