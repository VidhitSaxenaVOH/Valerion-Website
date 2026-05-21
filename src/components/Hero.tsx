"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { ArrowRight, Shield, TrendingUp, Clock, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./ThemeProvider";

/* ─── Rotating words ─────────────────────────────────── */
const rotatingWords = ["Management,", "Accuracy,", "Efficiency,", "Compliance,"];

/* ─── Metrics ────────────────────────────────────────── */
const metrics = [
  { prefix: "",  countTo: 98.4, suffix: "%",  decimals: 1, label: "Clean Claim Rate",     icon: TrendingUp  },
  { prefix: "-", countTo: 89,   suffix: "%",  decimals: 0, label: "Denial Reduction",     icon: CheckCircle },
  { prefix: "",  countTo: 99.7, suffix: "%",  decimals: 1, label: "Coding Accuracy",      icon: Shield      },
  { prefix: "",  countTo: 24,   suffix: "hr", decimals: 0, label: "Turnaround Time",      icon: Clock       },
  { prefix: "$", countTo: 2,    suffix: "B+", decimals: 0, label: "Revenue Recovered",    icon: TrendingUp  },
  { prefix: "",  countTo: 200,  suffix: "+",  decimals: 0, label: "Organizations Served", icon: CheckCircle },
];

/* ─── Marquee clients ─────────────────────────────────── */
const marqueeItems = [
  "Critical Access Hospitals",
  "Rural Health Networks",
  "Independent Physician Practices",
  "Specialty Clinics",
  "Physician Groups",
  "Small Health Systems",
  "Multi-Specialty Practices",
  "Outpatient Surgery Centers",
];

/* ─── Count-up hook ───────────────────────────────────── */
function useCountUp(target: number, decimals: number, duration = 1800) {
  const [val, setVal] = useState(0);
  const started = useRef(false);

  const run = useCallback(() => {
    if (started.current) return;
    started.current = true;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(parseFloat((eased * target).toFixed(decimals)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target, decimals, duration]);

  return { val, run };
}

/* ─── Single metric card ─────────────────────────────── */
function MetricCard({
  metric,
  index,
}: {
  metric: (typeof metrics)[0];
  index: number;
}) {
  const { val, run } = useCountUp(metric.countTo, metric.decimals);
  const ref = useRef<HTMLDivElement>(null);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          run();
          setTimeout(() => setComplete(true), 1900);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [run]);

  const Icon = metric.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.8 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col items-center gap-2.5 px-3 py-6 rounded-2xl cursor-default overflow-hidden
                 bg-black/[0.04] dark:bg-white/[0.025] border border-black/[0.08] dark:border-white/[0.07]
                 hover:-translate-y-2 hover:shadow-[0_16px_48px_rgba(245,197,24,0.13)]
                 transition-all duration-300"
    >
      {/* Top shimmer line — appears on hover */}
      <div
        className="absolute inset-x-0 top-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: "linear-gradient(90deg, transparent, rgba(245,197,24,0.95) 50%, transparent)" }}
      />

      {/* Bottom radial glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 90% 55% at 50% 120%, rgba(245,197,24,0.14) 0%, transparent 70%)" }}
      />

      {/* Yellow border overlay on hover */}
      <div className="absolute inset-0 rounded-2xl pointer-events-none border border-[#f5c518]/0 group-hover:border-[#f5c518]/35 transition-colors duration-300" />

      <Icon
        size={12}
        className="text-[#3A4750] dark:text-[#667880] group-hover:text-[#f5c518]/70 transition-colors duration-300"
      />

      {/* Number — pulses once when count-up lands */}
      <motion.div
        className="text-[1.7rem] font-black tabular-nums leading-none
                   text-[#303841] dark:text-white group-hover:text-[#f5c518] transition-colors duration-300"
        animate={complete ? { scale: [1, 1.12, 1] } : {}}
        transition={{ duration: 0.38, ease: "easeOut" }}
      >
        {metric.prefix}
        {metric.decimals > 0 ? val.toFixed(metric.decimals) : Math.floor(val)}
        {metric.suffix}
      </motion.div>

      <div className="text-[8.5px] text-[#3A4750] dark:text-[#7A8E98] group-hover:text-[#888] text-center leading-snug
                      transition-colors duration-300 font-semibold uppercase tracking-widest">
        {metric.label}
      </div>
    </motion.div>
  );
}

/* ─── Main Hero ───────────────────────────────────────── */
export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 50, y: 40 });
  const rafRef = useRef<number | null>(null);
  const targetPos = useRef({ x: 50, y: 40 });
  const { theme } = useTheme();

  const isDark = theme === "dark";

  /* Smooth mouse spotlight */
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

  /* Rotating words */
  useEffect(() => {
    const id = setInterval(() => {
      setWordIndex((i) => (i + 1) % rotatingWords.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden select-none">

      {/* ── Static background ── */}
      <div
        className="absolute inset-0"
        style={{
          background: isDark ? "#0a0a0a" : "#ffffff",
          transition: "background 0.35s ease",
        }}
      />

      {/* Animated blobs — yellow glows on slate dark, subtle on light */}
      <div
        className="absolute top-[-20%] left-[-10%] w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, #FFC717 0%, transparent 70%)",
          animation: "blob 12s ease-in-out infinite",
          filter: "blur(70px)",
          opacity: isDark ? 0.28 : 0.13,
          transition: "opacity 0.35s ease",
        }}
      />
      <div
        className="absolute bottom-[-10%] right-[-5%] w-[550px] h-[550px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, #FFC717 0%, transparent 70%)",
          animation: "blob2 15s ease-in-out infinite",
          filter: "blur(85px)",
          opacity: isDark ? 0.20 : 0.09,
          transition: "opacity 0.35s ease",
        }}
      />

      {/* Mouse spotlight */}
      <div
        className="absolute inset-0 pointer-events-none transition-none"
        style={{
          background: `radial-gradient(ellipse 55% 45% at ${mousePos.x}% ${mousePos.y}%, rgba(245,197,24,${isDark ? 0.18 : 0.08}) 0%, transparent 70%)`,
        }}
      />

      {/* Grid — slightly more visible in light mode */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(245,197,24,1) 1px, transparent 1px), linear-gradient(90deg, rgba(245,197,24,1) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          opacity: isDark ? 0.04 : 0.025,
          transition: "opacity 0.35s ease",
        }}
      />

      {/* Edge vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDark
            ? "radial-gradient(ellipse 120% 120% at 50% 50%, transparent 35%, rgba(10,10,10,0.88) 100%)"
            : "radial-gradient(ellipse 120% 120% at 50% 50%, transparent 35%, rgba(255,255,255,0.85) 100%)",
          transition: "background 0.35s ease",
        }}
      />

      {/* ── Content ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-32 pb-10 flex flex-col items-center text-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-10 flex items-center gap-2 px-4 py-1.5
                     bg-black/[0.04] dark:bg-white/[0.04] backdrop-blur-sm border border-black/[0.08] dark:border-white/[0.08]
                     rounded-full text-xs text-[#3A4750] dark:text-[#B0BFC8] cursor-default"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#f5c518]"
                style={{ animation: "pulse-ring 2s ease-out infinite" }} />
          Trusted by 200+ healthcare organizations across the US
          <ArrowRight size={11} className="text-[#f5c518]" />
        </motion.div>

        {/* Headline */}
        <div className="mb-8 overflow-visible" style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}>
          {/* Line 1 */}
          <div className="overflow-hidden">
            <motion.div
              initial={{ y: 90, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-extrabold leading-[0.9] tracking-tight text-[#303841] dark:text-white"
            >
              Revenue Cycle
            </motion.div>
          </div>

          {/* Line 2 — rotating word with shimmer */}
          <div className="overflow-hidden flex justify-center">
            <motion.div
              initial={{ y: 90, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-extrabold leading-[0.9] tracking-tight"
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
                    background: "linear-gradient(90deg, #c49010, #f5c518, #ffe066, #f5c518, #c49010)",
                    backgroundSize: "300% auto",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    animation: "shimmer 4s linear infinite",
                  }}
                >
                  {rotatingWords[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Line 3 */}
          <div className="overflow-hidden">
            <motion.div
              initial={{ y: 90, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-extrabold leading-[0.9] tracking-tight text-[#303841] dark:text-white"
            >
              Redefined.
            </motion.div>
          </div>
        </div>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-lg text-lg text-[#3A4750] dark:text-[#8EA0AA] leading-relaxed mb-10"
        >
          Onshore expertise meets offshore efficiency. We protect your revenue,
          eliminate denials, and ensure compliance — so you can focus on care.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-16"
        >
          <Link
            href="/contact#demo"
            className="group relative flex items-center gap-2 px-8 py-4 rounded-xl
                       font-bold text-base text-black overflow-hidden
                       transition-all duration-200 hover:scale-[1.04] active:scale-[0.97]"
            style={{
              background: "linear-gradient(135deg, #f5c518 0%, #e0a800 100%)",
              boxShadow: "0 0 0 0 rgba(245,197,24,0.4), 0 4px 24px rgba(245,197,24,0.25)",
              animation: "pulse-ring 2.5s ease-out infinite",
            }}
          >
            <span className="relative z-10">Book a Demo</span>
            <ArrowRight size={15} className="relative z-10 group-hover:translate-x-0.5 transition-transform" />
            {/* Shine sweep */}
            <span className="absolute inset-0 -skew-x-12 translate-x-[-110%] group-hover:translate-x-[110%] transition-transform duration-500 bg-white/20" />
          </Link>

          <Link
            href="/solutions"
            className="flex items-center gap-2 px-8 py-4 rounded-xl
                       border border-[#c4c4c8] dark:border-white/[0.1]
                       text-[#3A4750] dark:text-[#999] text-base
                       hover:border-[#f5c518]/60 hover:text-[#303841] dark:hover:text-white
                       transition-all duration-200 bg-white/60 dark:bg-white/[0.02]"
          >
            Explore Solutions
          </Link>
        </motion.div>

        {/* Metric cards */}
        <div className="w-full max-w-4xl">
          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="relative h-px w-full mb-8 origin-center"
          >
            <div className="absolute inset-0 bg-[#e4e4e7] dark:bg-[#3A4750]" />
            <div className="absolute inset-0"
                 style={{ background: "linear-gradient(90deg, transparent 0%, rgba(245,197,24,0.5) 50%, transparent 100%)" }} />
          </motion.div>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {metrics.map((m, i) => (
              <MetricCard key={m.label} metric={m} index={i} />
            ))}
          </div>

          {/* Trust row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.3 }}
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 mt-7 text-[11px] text-[#3A4750] dark:text-[#8EA0AA]"
          >
            <span className="flex items-center gap-1.5">
              <Shield size={11} className="text-[#f5c518]/70" />HIPAA Compliant
            </span>
            <span className="text-[#d4d4d8] dark:text-[#2a2a2a]">·</span>
            <span className="flex items-center gap-1.5">
              <Shield size={11} className="text-[#f5c518]/70" />ISO 27001 Certified
            </span>
            <span className="text-[#d4d4d8] dark:text-[#2a2a2a]">·</span>
            <span>20+ Years of Experience</span>
            <span className="text-[#d4d4d8] dark:text-[#2a2a2a]">·</span>
            <span>No Long-Term Contract Required</span>
          </motion.div>
        </div>
      </div>

      {/* ── Marquee ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.4 }}
        className="relative z-10 w-full border-t border-[#e4e4e7] dark:border-[#303841] py-4 overflow-hidden mt-4"
      >
        <div className="flex gap-12 w-max"
             style={{ animation: "marquee 22s linear infinite" }}>
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="text-xs text-[#3A4750] dark:text-[#556068] whitespace-nowrap flex items-center gap-3">
              <span className="w-1 h-1 rounded-full bg-[#f5c518]/40 inline-block" />
              {item}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
