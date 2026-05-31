import React from 'react';
import { motion } from 'framer-motion';

/* ---- small label / eyebrow ---- */
export function Eyebrow({ children, className = "", color = "text-foam" }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className="h-px w-8 bg-gold/60"></span>
      <span className={`whitespace-nowrap text-[11px] sm:text-xs uppercase tracking-luxe ${color}`}>{children}</span>
    </div>
  );
}

/* ---- scroll reveal wrapper (whileInView) ---- */
export function Reveal({ children, delay = 0, y = 34, className = "", once = true }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.3 }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ---- staggered word-by-word headline (CSS-driven, no per-word motion node) ---- */
export function SplitHeadline({ text, className = "", wordClass = "", delay = 0 }) {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={w + i} className="inline-block overflow-hidden align-bottom" aria-hidden="true">
          <span
            className={`inline-block ${wordClass}`}
            style={{ animation: `wordrise 1s cubic-bezier(.16,1,.3,1) ${delay + i * 0.085}s both${wordClass.includes("sheen") ? ", sheen 6s linear infinite" : ""}` }}
          >
            {w}&nbsp;
          </span>
        </span>
      ))}
    </span>
  );
}

/* ---- liquid wave divider: two crawling layers of an SVG wave ---- */
export function WaveDivider({ from = "#050f1a", to = "#0a1f33", flip = false, height = 120 }) {
  const path = "M0,40 C150,80 350,0 600,40 C850,80 1050,0 1200,40 L1200,120 L0,120 Z";
  return (
    <div
      className="relative w-full overflow-hidden leading-[0]"
      style={{ height, background: from, transform: flip ? "scaleY(-1)" : "none" }}
      aria-hidden="true"
    >
      <div className="wavecrawl2 absolute bottom-0 left-0 flex w-[200%] opacity-40">
        {[0, 1].map((k) => (
          <svg key={k} viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-1/2" style={{ height }}>
            <path d={path} fill={to} opacity="0.5" />
          </svg>
        ))}
      </div>
      <div className="wavecrawl absolute bottom-0 left-0 flex w-[200%]">
        {[0, 1].map((k) => (
          <svg key={k} viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-1/2" style={{ height }}>
            <path d={path} fill={to} />
          </svg>
        ))}
      </div>
    </div>
  );
}

/* ---- gold hairline with a slow travelling highlight ---- */
export function GoldRule({ className = "" }) {
  return (
    <div className={`relative h-px w-full overflow-hidden bg-gold/25 ${className}`}>
      <motion.div
        className="absolute top-0 h-px w-1/3 bg-gradient-to-r from-transparent via-gold2 to-transparent"
        animate={{ x: ["-120%", "420%"] }}
        transition={{ duration: 5.5, ease: "easeInOut", repeat: Infinity, repeatDelay: 1.5 }}
      />
    </div>
  );
}

/* ---- primary CTA button with liquid fill on hover ---- */
export function CTA({ children, href = "#reserve", solid = false, onClick, className = "" }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-8 py-4 whitespace-nowrap
        text-[12px] uppercase tracking-wide2 transition-colors duration-500
        ${solid ? "bg-gold text-abyss" : "border border-gold/50 text-pearl hover:text-abyss"} ${className}`}
    >
      {!solid && (
        <span className="absolute inset-0 -z-0 translate-y-full bg-gold transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0"></span>
      )}
      <span className="relative z-10 flex items-center gap-3">
        {children}
        <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">→</span>
      </span>
    </a>
  );
}
