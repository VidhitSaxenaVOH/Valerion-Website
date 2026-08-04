"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./ThemeProvider";
import MetricsStrip from "./MetricsStrip";

const rotatingWords = ["Coding Errors", "Claim Denials", "Revenue Leakage", "Compliance Risk", "Staffing Gaps", "Billing Backlogs"];

// Demo media — accepts an .mp4/.webm VIDEO or a .gif (auto-detected below). Paste your URL here.
const demoMediaUrl = "https://voh-tool-assets-654240962242-ap-south-1-an.s3.ap-south-1.amazonaws.com/WhatsApp+Video+2026-07-14+at+4.30.03+PM.mp4";
const isVideoDemo = /\.(mp4|webm|mov)(\?|#|$)/i.test(demoMediaUrl);

const marqueeItems = [
  "Medical Coding Solutions",
  "Billing Solutions",
  "Auditing Solutions",
  "Education Solutions",
  "Electronic Data Management",
  "Revenue Cycle Management",
];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 50, y: 40 });
  const rafRef = useRef<number | null>(null);
  const targetPos = useRef({ x: 50, y: 40 });
  const { theme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      targetPos.current = {
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      };
    };
    const lerp = () => {
      setMousePos((prev) => ({
        x: prev.x + (targetPos.current.x - prev.x) * 0.06,
        y: prev.y + (targetPos.current.y - prev.y) * 0.06,
      }));
      rafRef.current = requestAnimationFrame(lerp);
    };
    window.addEventListener("mousemove", onMove);
    rafRef.current = requestAnimationFrame(lerp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    const id = setInterval(() => setWordIndex((i) => (i + 1) % rotatingWords.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center overflow-hidden select-none">

      {/* ── Backgrounds ── */}
      <div className="absolute inset-0" style={{ background: isDark ? "#303841" : "#ffffff", transition: "background 0.35s ease" }} />
      {isDark ? (
        <>
          <div
            className="absolute top-[-20%] left-[-10%] w-[700px] h-[700px] rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, #FFB700 0%, transparent 70%)", animation: "blob 12s ease-in-out infinite", filter: "blur(70px)", opacity: 0.14 }}
          />
          <div
            className="absolute bottom-[-10%] right-[-5%] w-[550px] h-[550px] rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, #FFB700 0%, transparent 70%)", animation: "blob2 15s ease-in-out infinite", filter: "blur(85px)", opacity: 0.10 }}
          />
          <div
            className="absolute inset-0 pointer-events-none transition-none"
            style={{ background: `radial-gradient(ellipse 55% 45% at ${mousePos.x}% ${mousePos.y}%, rgba(255,183,0,0.18) 0%, transparent 70%)` }}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ backgroundImage: "linear-gradient(rgba(255,183,0,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,183,0,1) 1px, transparent 1px)", backgroundSize: "72px 72px", opacity: 0.04 }}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse 120% 120% at 50% 50%, transparent 35%, rgba(48,56,65,0.92) 100%)" }}
          />
        </>
      ) : (
        // Same dotted-grid hero background used on the About Us page hero
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(rgba(15,15,15,0.07) 1.3px, transparent 1.3px)",
            backgroundSize: "26px 26px",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent 82%)",
            maskImage: "linear-gradient(to bottom, black, transparent 82%)",
          }}
        />
      )}

      {/* ── Above-fold: fills one screen ── */}
      <div className="relative z-10 flex-1 w-full flex flex-col items-center justify-center max-w-7xl mx-auto px-6 pt-24 pb-8 text-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-5 flex items-center gap-2 px-4 py-1.5
                     bg-black/[0.04] dark:bg-white/[0.04] backdrop-blur-sm border border-black/[0.08] dark:border-white/[0.08]
                     rounded-full text-xs text-[#0f0f0f]/60 dark:text-[#B0BFC8] cursor-default"
        style={{ fontFamily: "var(--font-helvatica-neue)" }} >
          <span className="w-1.5 h-1.5 rounded-full bg-[#FFB700]" style={{ animation: "pulse-ring 2s ease-out infinite" }} />
          Trusted by healthcare organizations across the US
          <ArrowRight size={11} className="text-[#FFB700]" />
        </motion.div>

        {/* Headline */}
        <div className="mb-5">
          <motion.div
            initial={{ y: 32, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="text-[clamp(2rem,4.5vw,4rem)] font-bold tracking-tight leading-none text-[#0f0f0f] dark:text-white"
          style={{ fontFamily: "var(--font-helvatica-neue)" }} >
            Protect Revenue from
          </motion.div>

          <div className="flex justify-center mt-1">
            <motion.div
              initial={{ y: 32, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2rem,4.5vw,4rem)] font-bold tracking-tight leading-none"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={wordIndex}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -40, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                  style={{
                    background: "linear-gradient(90deg, #c49010, #FFB700, #ffe066, #FFB700, #c49010)",
                    backgroundSize: "300% auto",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    animation: "shimmer 4s linear infinite",
                    fontFamily: "var(--font-helvatica-neue)"
                  }}
                >
                  {rotatingWords[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl text-lg text-[#0f0f0f]/60 dark:text-[#8EA0AA] leading-relaxed mb-7"
        style={{fontFamily: "var(--font-jost)"}}>
          End-to-end RCM — medical coding, CDI, auditing, risk adjustment &amp; analytics. Cut denials, close DNFB faster, and reclaim lost revenue with 99.7% coding accuracy.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center gap-4"
        >
          <Link
            href="/contact#demo"
            className="group relative flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-base text-black overflow-hidden transition-all duration-200 hover:scale-[1.04] active:scale-[0.97]"
            style={{ background: "linear-gradient(135deg, #FFB700 0%, #e0a800 100%)", boxShadow: "0 0 0 0 rgba(255,183,0,0.4), 0 4px 24px rgba(255,183,0,0.25)", animation: "pulse-ring 2.5s ease-out infinite",fontFamily: "var(--font-helvatica-neue)" }}
          >
            <span className="relative z-10">Book a Demo</span>
            <ArrowRight size={15} className="relative z-10 group-hover:translate-x-0.5 transition-transform" />
            <span className="absolute inset-0 -skew-x-12 translate-x-[-110%] group-hover:translate-x-[110%] transition-transform duration-500 bg-white/20" />
          </Link>
        </motion.div>
      </div>

      {/* ── Below-fold: GIF + MetricsStrip ── */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 pb-8">

        {/* Demo GIF card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-2"
        >
          <div
            className="relative rounded-2xl overflow-hidden shadow-xl dark:shadow-2xl dark:shadow-black/40"
            style={{ border: isDark ? "1px solid rgba(255,183,0,0.25)" : "1px solid #D4D4D4" }}
          >
            {/* Top accent */}
            <div className="absolute inset-x-0 top-0 h-px z-10" style={{ background: "linear-gradient(90deg, transparent, rgba(255,183,0,0.6), transparent)" }} />

            {/* Browser bar */}
            <div
              className="flex items-center gap-2 px-4 py-3 border-b"
              style={{ background: isDark ? "#445060" : "#F0F0F0", borderColor: isDark ? "#303841" : "#D4D4D4" }}
            >
              <div className="flex gap-1.5 flex-shrink-0">
                <div className="w-2.5 h-2.5 rounded-full bg-[#d4d4d8] dark:bg-white/20" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#d4d4d8] dark:bg-white/20" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#d4d4d8] dark:bg-white/20" />
              </div>
              <div
                className="ml-3 flex-1 rounded px-3 py-1 text-[11px]"
                style={{ background: isDark ? "rgba(0,0,0,0.28)" : "#ebebeb", color: isDark ? "rgba(255,255,255,0.55)" : "#607882",fontFamily: "var(--font-helvatica-neue)" }}
              >
                app.valerionhealth.com
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <motion.span
                  className="w-1.5 h-1.5 rounded-full bg-[#FFB700] inline-block"
                  animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                />
                <span className="text-[10px] text-[#FFB700]/70 font-medium">Live</span>
              </div>
            </div>

            {/* GIF or placeholder */}
            <div
              className="relative aspect-video overflow-hidden"
              style={{ background: isDark ? "#3A4750" : "#EEEEEE" }}
            >
              {demoMediaUrl ? (
                isVideoDemo ? (
                  <video
                    src={demoMediaUrl}
                    className="w-full h-full object-cover"
                    width={1280}
                    height={720}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label="Valerion Health Platform Demo"
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={demoMediaUrl}
                    alt="Valerion Health Platform Demo"
                    className="w-full h-full object-cover"
                    width={1280}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                )
              ) : (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center px-8">
                  <div className="w-16 h-16 rounded-2xl bg-[#FFB700]/10 border border-[#FFB700]/20 flex items-center justify-center">
                    <span className="text-2xl font-bold text-[#FFB700]">▶</span>
                  </div>
                  <div className="text-[#0f0f0f] dark:text-[#EEEEEE] font-bold text-lg">Platform Demo</div>
                  <div className="text-xs text-[#0f0f0f]/60 dark:text-[#A0B0BA] border border-dashed border-[#D4D4D4] dark:border-[#445060] rounded-lg px-4 py-2">
                    Set <code className="text-[#FFB700]">demoMediaUrl</code> in Hero.tsx to show your demo
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Metrics strip */}
        <MetricsStrip />
      </div>

      {/* ── Ticker — full width ── */}
      <div className="relative z-10 w-full border-t border-[#E4E4E4] dark:border-[#445060] py-4 overflow-hidden">
        <div className="flex gap-12 w-max" style={{ animation: "marquee 22s linear infinite" }}>
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="text-xs text-[#0f0f0f]/60 dark:text-[#7A8E98] whitespace-nowrap flex items-center gap-3">
              <span className="w-1 h-1 rounded-full bg-[#FFB700]/40 inline-block" />
              {item}
            </span>
          ))}
        </div>
      </div>

    </section>
  );
}
