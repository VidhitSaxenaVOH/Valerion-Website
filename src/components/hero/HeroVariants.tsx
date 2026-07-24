"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ShieldCheck, Lock, Award } from "lucide-react";
import SectionBadge from "@/components/SectionBadge";
import ValerionMark from "./ValerionMark";

const ease = [0.22, 1, 0.36, 1] as const;
const SHIELD_PATH = "M50 5 L90 21 V57 C90 88 71 106 50 114 C29 106 10 88 10 57 V21 Z";

/** Shared content contract — the same props drive every signature hero, so
 *  swapping the chosen variant across pages is a one-line change. */
export interface HeroProps {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
}

const trust = [
  { icon: ShieldCheck, label: "HIPAA Compliant" },
  { icon: Lock, label: "SOC 2 Type II" },
  { icon: Award, label: "ISO 27001" },
];

function TrustRow({ onDark }: { onDark: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
      {trust.map((t) => (
        <span key={t.label} className={`inline-flex items-center gap-1.5 text-[12.5px] font-medium ${onDark ? "text-white/55" : "text-[#607882] dark:text-[#8EA0AA]"}`}>
          <t.icon size={13} className="text-[#FFC717]" /> {t.label}
        </span>
      ))}
    </div>
  );
}

function ShieldClip({ id }: { id: string }) {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden focusable="false">
      <defs>
        <clipPath id={id} clipPathUnits="objectBoundingBox">
          <path d="M0.5 0.042 L0.9 0.175 L0.9 0.475 C0.9 0.733 0.71 0.883 0.5 0.95 C0.29 0.883 0.1 0.733 0.1 0.475 L0.1 0.175 Z" />
        </clipPath>
      </defs>
    </svg>
  );
}

/* Faint descending double-V used as a background flourish */
function VVFlow({ className, color = "#FFC717" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 100 110" className={className} fill="none" aria-hidden="true">
      <path d="M34 20 L50 50 L66 20" stroke={color} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M26 46 L50 92 L74 46" stroke={color} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ══════════════════════════════════════════════════════════════════════
   VARIANT L — "Ledger"  (light)
   Split Ledger (B) layout on a light background, with the double-V: a faint VV
   watermark behind (K-style) and the mark seated in a framed panel on the right.
   ══════════════════════════════════════════════════════════════════════ */
export function HeroLedger({ eyebrow, titleLead, titleAccent, subtitle, ctaLabel, ctaHref }: HeroProps) {
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-white dark:bg-[#303841] pt-28 pb-16 md:pt-32 md:pb-20">
      {/* faint double-V watermark (K-style), top-right on light */}
      <div aria-hidden className="absolute -top-16 right-[-4%] w-[min(560px,80vw)] opacity-[0.06] dark:opacity-[0.05] pointer-events-none">
        <VVFlow className="w-full h-auto" color="#303841" />
      </div>
      <div className="absolute inset-0 pointer-events-none opacity-[0.04] dark:opacity-[0.05]" style={{ backgroundImage: "linear-gradient(rgba(245,197,24,1) 1px, transparent 1px), linear-gradient(90deg, rgba(245,197,24,1) 1px, transparent 1px)", backgroundSize: "56px 56px" }} />

      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
        <div className="text-left">
          <motion.div initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, ease }} className="mb-5">
            <SectionBadge>{eyebrow}</SectionBadge>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.1, ease }}
            className="text-[clamp(2rem,4.4vw,3.4rem)] font-black leading-[1.06] tracking-tight text-[#303841] dark:text-white mb-5">
            {titleLead}{" "}
            <span className="relative inline-block text-[#FFC717]">
              {titleAccent}
              <motion.span className="absolute left-0 -bottom-1 h-[3px] rounded-full bg-[#FFC717]"
                initial={{ width: reduce ? "100%" : 0 }} animate={{ width: "100%" }} transition={{ duration: 0.7, delay: 0.7, ease }} />
            </span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.2, ease }}
            className="text-base md:text-lg font-medium text-[#3A4750] dark:text-[#C8D2D8] max-w-xl mb-8 leading-relaxed">
            {subtitle}
          </motion.p>
          <motion.div initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.3, ease }} className="flex flex-col items-start gap-5">
            <Link href={ctaHref} className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-base text-black bg-[#FFC717] hover:bg-[#e0b010] transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]">
              {ctaLabel} <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <TrustRow onDark={false} />
          </motion.div>
        </div>

        {/* framed panel holding the double-V */}
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.25, ease }}
          className="relative mx-auto w-full max-w-sm aspect-square">
          <div className="absolute inset-0 rounded-3xl border border-[#E4E4E4] dark:border-[#445060] bg-gradient-to-br from-[#F7F7F7] to-white dark:from-[#2C353D] dark:to-[#3A4750]" style={{ boxShadow: "0 24px 60px rgba(48,56,65,0.14)" }} />
          <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 42%, rgba(245,197,24,0.14) 0%, transparent 60%)" }} />
          {[["top-4 left-4", "border-t-2 border-l-2"], ["top-4 right-4", "border-t-2 border-r-2"], ["bottom-4 left-4", "border-b-2 border-l-2"], ["bottom-4 right-4", "border-b-2 border-r-2"]].map(([pos, b]) => (
            <span key={pos} className={`absolute ${pos} w-6 h-6 ${b} border-[#FFC717] rounded-[3px]`} />
          ))}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div animate={reduce ? {} : { y: [-6, 6, -6] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
              {/* shield edge in yellow, double-V in charcoal for contrast on light */}
              <ValerionMark variant="crest" color="#FFC717" vvColor="#303841" className="w-40 h-auto dark:hidden" />
              <ValerionMark variant="crest" color="#FFC717" vvColor="#EEEEEE" className="w-40 h-auto hidden dark:block" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════════
   VARIANT I — "Crest"  (recommended)
   The double-V seated inside a line-art shield, as the centerpiece above the
   headline. Shield form + the VV mark — brand-true without copying the logo.
   ══════════════════════════════════════════════════════════════════════ */
export function HeroCrest({ eyebrow, titleLead, titleAccent, subtitle, ctaLabel, ctaHref }: HeroProps) {
  const reduce = useReducedMotion();
  return (
    <section className="relative flex items-center justify-center overflow-hidden bg-[#303841] min-h-[82vh] pt-28 pb-20">
      <div className="absolute inset-0 pointer-events-none opacity-[0.05]" style={{ backgroundImage: "linear-gradient(rgba(245,197,24,1) 1px, transparent 1px), linear-gradient(90deg, rgba(245,197,24,1) 1px, transparent 1px)", backgroundSize: "64px 64px", maskImage: "radial-gradient(ellipse 60% 65% at 50% 40%, #000 0%, transparent 78%)" }} />

      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        <div className="relative flex justify-center mb-8">
          <div aria-hidden className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full" style={{ background: "radial-gradient(circle, rgba(255,199,23,0.16) 0%, transparent 62%)" }} />
          <motion.div initial={{ opacity: 0, scale: 0.8, y: 8 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.7, ease }} className="relative">
            <motion.div animate={reduce ? {} : { y: [-4, 4, -4] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
              <ValerionMark variant="crest" className="w-24 sm:w-28 h-auto drop-shadow-[0_10px_30px_rgba(255,199,23,0.25)]" />
            </motion.div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35, ease }} className="flex justify-center mb-5">
          <SectionBadge onDark>{eyebrow}</SectionBadge>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45, ease }}
          className="text-[clamp(2rem,4.4vw,3.4rem)] font-black leading-[1.06] tracking-tight text-white mb-5">
          {titleLead} <span className="text-[#FFC717]">{titleAccent}</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.55, ease }}
          className="text-base md:text-xl font-semibold text-white/80 max-w-xl mx-auto mb-9">
          {subtitle}
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.65, ease }} className="flex flex-col items-center gap-8">
          <Link href={ctaHref} className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-base text-black bg-[#FFC717] hover:bg-[#e0b010] transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]">
            {ctaLabel} <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <TrustRow onDark />
        </motion.div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════════
   VARIANT J — "Portal"
   The media panel is cut to the shield shape; the double-V sits inside over an
   abstract grid/glow, with a scanning line. Text on the left. Light/dark.
   ══════════════════════════════════════════════════════════════════════ */
export function HeroPortal({ eyebrow, titleLead, titleAccent, subtitle, ctaLabel, ctaHref }: HeroProps) {
  const reduce = useReducedMotion();
  const clipId = "valerion-shield-portal";
  return (
    <section className="relative overflow-hidden bg-white dark:bg-[#303841] pt-28 pb-16 md:pt-32 md:pb-20">
      <ShieldClip id={clipId} />
      <div className="absolute inset-0 pointer-events-none opacity-[0.04] dark:opacity-[0.05]" style={{ backgroundImage: "linear-gradient(rgba(245,197,24,1) 1px, transparent 1px), linear-gradient(90deg, rgba(245,197,24,1) 1px, transparent 1px)", backgroundSize: "56px 56px" }} />

      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
        <div className="text-left">
          <motion.div initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, ease }} className="mb-5">
            <SectionBadge>{eyebrow}</SectionBadge>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.1, ease }}
            className="text-[clamp(2rem,4.4vw,3.4rem)] font-black leading-[1.06] tracking-tight text-[#303841] dark:text-white mb-5">
            {titleLead} <span className="text-[#FFC717]">{titleAccent}</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.2, ease }}
            className="text-base md:text-lg font-medium text-[#3A4750] dark:text-[#C8D2D8] max-w-xl mb-8 leading-relaxed">
            {subtitle}
          </motion.p>
          <motion.div initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.3, ease }} className="flex flex-col items-start gap-5">
            <Link href={ctaHref} className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-base text-black bg-[#FFC717] hover:bg-[#e0b010] transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]">
              {ctaLabel} <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <TrustRow onDark={false} />
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.75, delay: 0.2, ease }}
          className="relative mx-auto w-full max-w-[360px]">
          <div aria-hidden className="absolute -inset-6" style={{ background: "radial-gradient(circle at 50% 45%, rgba(255,199,23,0.18) 0%, transparent 60%)" }} />
          <div className="relative aspect-[100/120] w-full" style={{ clipPath: `url(#${clipId})` }}>
            <div className="absolute inset-0 bg-gradient-to-br from-[#2C353D] to-[#3A4750]" />
            <div className="absolute inset-0 opacity-[0.16]" style={{ backgroundImage: "linear-gradient(rgba(255,199,23,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,199,23,1) 1px, transparent 1px)", backgroundSize: "26px 26px" }} />
            <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 70% 55% at 50% 40%, rgba(255,199,23,0.20) 0%, transparent 68%)" }} />
            {!reduce && (
              <motion.div aria-hidden className="absolute left-0 right-0 h-[2px]" style={{ background: "linear-gradient(90deg, transparent, #FFC717, transparent)", boxShadow: "0 0 16px 2px rgba(255,199,23,0.6)" }}
                animate={{ top: ["16%", "84%", "16%"] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />
            )}
            <div className="absolute inset-0 flex items-center justify-center pb-3">
              <ValerionMark variant="vv" className="w-24 h-auto drop-shadow-[0_6px_18px_rgba(255,199,23,0.4)]" />
            </div>
          </div>
          <svg viewBox="0 0 100 120" className="absolute inset-0 w-full h-full pointer-events-none" fill="none" aria-hidden>
            <path d={SHIELD_PATH} stroke="#FFC717" strokeWidth={2} strokeOpacity={0.9} strokeLinejoin="round" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════════
   VARIANT K — "Descent"
   The double-V's downward motion becomes the theme: a giant faint VV watermark
   plus a small crisp mark, with content flowing beneath. Energetic, forward.
   ══════════════════════════════════════════════════════════════════════ */
export function HeroDescent({ eyebrow, titleLead, titleAccent, subtitle, ctaLabel, ctaHref }: HeroProps) {
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-[#2C353D] pt-28 pb-16 md:pt-32 md:pb-20 min-h-[80vh] flex items-center">
      {/* giant faint VV watermark, centred */}
      <div aria-hidden className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(640px,120vw)] opacity-[0.05] pointer-events-none">
        <VVFlow className="w-full h-auto" />
      </div>

      {/* horizontal scanner sweeping end-to-end across the screen */}
      {!reduce && (
        <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* soft light band */}
          <motion.div className="absolute top-0 bottom-0 w-40"
            style={{ background: "linear-gradient(90deg, transparent, rgba(255,199,23,0.14), transparent)" }}
            initial={{ left: "-10%" }}
            animate={{ left: ["-10%", "100%", "-10%"] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }} />
          {/* crisp scan line */}
          <motion.div className="absolute top-0 bottom-0 w-[2px]"
            style={{ background: "linear-gradient(180deg, transparent, #FFC717, transparent)", boxShadow: "0 0 16px 2px rgba(255,199,23,0.6)" }}
            initial={{ left: "0%" }}
            animate={{ left: ["0%", "100%", "0%"] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }} />
        </div>
      )}

      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(255,199,23,0.10) 0%, transparent 60%)" }} />

      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease }} className="flex justify-center mb-6">
          <ValerionMark variant="vv" className="w-16 h-auto" />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3, ease }} className="flex justify-center mb-5">
          <SectionBadge onDark>{eyebrow}</SectionBadge>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4, ease }}
          className="text-[clamp(2.1rem,4.6vw,3.6rem)] font-black leading-[1.05] tracking-tight text-white mb-5">
          {titleLead} <span className="text-[#FFC717]">{titleAccent}</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.5, ease }}
          className="text-base md:text-xl font-semibold text-white/75 max-w-xl mx-auto mb-9">
          {subtitle}
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.6, ease }} className="flex flex-col items-center gap-8">
          <Link href={ctaHref} className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-base text-black bg-[#FFC717] hover:bg-[#e0b010] transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]">
            {ctaLabel} <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <TrustRow onDark />
        </motion.div>
      </div>

      {/* descending chevron accents down the sides */}
      {!reduce && [0, 1, 2].map((i) => (
        <motion.div key={i} aria-hidden className="absolute left-1/2 -translate-x-1/2"
          style={{ bottom: `${8 + i * 6}%` }}
          animate={{ opacity: [0, 0.5, 0], y: [0, 10, 20] }}
          transition={{ duration: 2, delay: i * 0.3, repeat: Infinity, ease: "easeInOut" }}>
          <svg width="18" height="10" viewBox="0 0 18 10" fill="none"><path d="M2 2 L9 8 L16 2" stroke="#FFC717" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" /></svg>
        </motion.div>
      ))}
    </section>
  );
}
