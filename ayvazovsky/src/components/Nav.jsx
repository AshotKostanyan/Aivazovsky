import React, { useState, useEffect } from 'react';
import { CTA } from './Primitives';
import { useLanguage } from '../i18n';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const links = [
    [t.nav.concept, "#concept"],
    [t.nav.menu, "#menu"],
    [t.nav.gallery, "#gallery"],
    [t.nav.visit, "#footer"],
  ];

  return (
    <header
      style={{ animation: "navdrop 1s cubic-bezier(.16,1,.3,1) .2s both" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500
        ${scrolled ? "bg-abyss/85 backdrop-blur-md border-b border-gold/15 py-4" : "bg-transparent py-6"}`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 lg:px-10">
        <a href="#top" className="flex flex-col leading-none">
          <span className="font-display text-2xl tracking-[0.34em] text-pearl">AIVAZOVSKY</span>
          <span className="mt-1 text-[9px] tracking-luxe text-gold">RESTAURANT · YEREVAN</span>
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href}
              className="group relative text-[12px] uppercase tracking-wide2 text-pearl/80 transition-colors hover:text-pearl">
              {label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-6">
          <div className="flex gap-3 text-[11px] uppercase tracking-wide2">
            {["en", "ru", "hy"].map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`transition-colors ${lang === l ? "text-gold" : "text-pearl/40 hover:text-pearl"}`}
              >
                {l}
              </button>
            ))}
          </div>
          <CTA href="#reserve" solid className="!px-6 !py-3">{t.nav.book}</CTA>
        </div>

        <button onClick={() => setOpen(o => !o)} className="md:hidden text-pearl" aria-label="menu">
          <div className={`h-px w-7 bg-pearl transition-all ${open ? "translate-y-[3px] rotate-45" : ""}`}></div>
          <div className={`mt-1.5 h-px w-7 bg-pearl transition-all ${open ? "-translate-y-[3px] -rotate-45" : ""}`}></div>
        </button>
      </div>

      <div className={`grid overflow-hidden md:hidden transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="min-h-0 overflow-hidden">
          <div className="flex flex-col gap-5 border-t border-gold/15 bg-abyss/95 px-6 py-7">
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)}
                className="text-sm uppercase tracking-wide2 text-pearl/85">{label}</a>
            ))}
            <div className="mt-2 flex items-center justify-between">
              <CTA href="#reserve" solid onClick={() => setOpen(open => !open)} className="!px-6 !py-3 w-max">{t.nav.book}</CTA>
              <div className="flex gap-4 text-[12px] uppercase tracking-wide2">
                {["en", "ru", "hy"].map((l) => (
                  <button
                    key={l}
                    onClick={() => { setLang(l); setOpen(false); }}
                    className={`transition-colors ${lang === l ? "text-gold" : "text-pearl/40 hover:text-pearl"}`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
