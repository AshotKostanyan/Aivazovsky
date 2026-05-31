import React from 'react';
import { GoldRule } from './Primitives';
import { useLanguage } from '../i18n';

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer id="footer" className="relative bg-abyss pt-20 pb-10">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-3 sm:items-center">
          <div className="flex items-center gap-5">
            <img src="assets/logo-crest.jpg" alt="Aivazovsky crest" className="h-20 w-20 rounded-full object-cover ring-1 ring-gold/30" />
            <div>
              <div className="font-display text-2xl tracking-[0.28em] text-pearl">{t.footer.brand}</div>
              <div className="mt-1 text-[9px] tracking-luxe text-gold">{t.footer.tag}</div>
            </div>
          </div>

          <div className="text-center text-sm leading-relaxed text-pearl/65">
            {t.footer.addr}<br />{t.footer.hrs}
          </div>

          <div className="flex gap-3 sm:justify-end">
            {t.footer.links.map(([l, h]) => (
              <a key={l} href={h} className="rounded-full border border-gold/30 px-5 py-2.5 text-[11px] uppercase tracking-wide2 text-pearl/80 transition-colors hover:border-gold hover:text-gold">{l}</a>
            ))}
          </div>
        </div>

        <div className="mt-14"><GoldRule /></div>
        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-[11px] tracking-wide2 text-pearl/40 sm:flex-row">
          <span>© {new Date().getFullYear()} {t.footer.copy}</span>
          <span className="font-script text-base text-gold/60">{t.footer.motto}</span>
          <span>{t.footer.svc}</span>
        </div>
      </div>
    </footer>
  );
}
