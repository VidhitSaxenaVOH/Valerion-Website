"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SectionBadge from "./SectionBadge";
// import MetricsStrip from "./MetricsStrip";

// const marqueeItems = [
//   "Critical Access Hospitals",
//   "Rural Health Networks",
//   "Independent Physician Practices",
//   "Specialty Clinics",
//   "Physician Groups",
//   "Small Health Systems",
//   "Multi-Specialty Practices",
//   "Outpatient Surgery Centers",
// ];

const STEP_DURATION = 10000;
const PROGRESS_STEP = 50;

const steps = [
  {
    number: "01",
    label: "Hybrid Offshore-onshore Efficiency",
    headline: "98% Accuracy, First Time.",
    description:
      "We provide tailored RCM outsourcing solutions. You can choose to fully outsource your operations to us or benefit from our staff augmentation solutions.",
    bullets: [
      "Onshore specialists bring high level service & consultative expertise",
      "Offshore teams optimize workflows & reduce costs",
      "A fully integrated model for accuracy, speed & financial strength",
    ],
    gifLabel: "Coding & Claim Submission Flow",
    gifUrl: "https://voh-tool-assets-654240962242-ap-south-1-an.s3.ap-south-1.amazonaws.com/valerion+reel_1.gif",
  },
  {
    number: "02",
    label: "End-to-end RCM Solution",
    headline: "Stop Denials Before They Happen.",
    description:
      "We don’t process claims cheaper, we prevent denials, protect revenue, and give you a clean, real‑time view of your revenue cycle, so you can focus on giving care.",
    bullets: [
      "Proactive Denial Prevention",
      "Regulatory Compliance & CDI ",
      "Reduced Collection Cost ",
    ],
    gifLabel: "Denial Prevention & AI Scrubbing",
    gifUrl: "https://voh-tool-assets-654240962242-ap-south-1-an.s3.ap-south-1.amazonaws.com/valerion+reel_2.gif",
  },
  {
    number: "03",
    label: "Track Revenue in Real-Time",
    headline: "Full Visibility Into Every Dollar.",
    description:
      "Your RCM analytics dashboard gives you live KPIs, payer benchmarks, A/R aging, and trend analysis — so nothing hides in a spreadsheet.",
    bullets: [
      "HIPAA & ISO 27001 compliant infrastructure",
      "Dedicated account manager for every client ",
      "Real-time RCM analytics and KPI dashboard ",
      "Customizable workflows per practice type  ",
      "48-hour onboarding SLA ",
      "EHR-agnostic integration ",
      "24/7 support coverage ",
      "Monthly performance reviews & reporting  ",
    ],
    gifLabel: "RCM Analytics Dashboard",
    gifUrl: "https://voh-tool-assets-654240962242-ap-south-1-an.s3.ap-south-1.amazonaws.com/valerion+reel.gif",
  },
];

export default function Stats() {
  const [active, setActive]     = useState(0);
  const [progress, setProgress] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hoveredRef  = useRef(false);

  const startTimers = (_index: number) => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (progressRef.current) clearInterval(progressRef.current);
    setProgress(0);

    const inc = (PROGRESS_STEP / STEP_DURATION) * 100;
    progressRef.current = setInterval(() => {
      if (hoveredRef.current) return;
      setProgress((p) => Math.min(p + inc, 100));
    }, PROGRESS_STEP);

    intervalRef.current = setInterval(() => {
      if (hoveredRef.current) return;
      setActive((prev) => {
        const next = (prev + 1) % steps.length;
        startTimers(next);
        return next;
      });
    }, STEP_DURATION);
  };

  useEffect(() => {
    startTimers(0);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (progressRef.current) clearInterval(progressRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    hoveredRef.current = isHovered;
    if (!isHovered) startTimers(active);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHovered]);

  const handleStepClick = (i: number) => { setActive(i); startTimers(i); };

  return (
    <section className="relative py-16 overflow-hidden bg-[#F5F5F5] dark:bg-[#3A4750]">
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 100%, rgba(255,183,0,0.06) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 40% 30% at 80% 20%, rgba(255,183,0,0.04) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <SectionBadge variant="eyebrow" code="01" className="mb-4">Why Choose Us</SectionBadge>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-none text-[#0f0f0f] dark:text-white" style={{fontFamily: "var(--font-helvatica-neue)"}}>
            The Valerion Advantage
          </h2>
        </motion.div>

        {/* Step tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-start gap-0 mb-10 max-w-4xl mx-auto"
        >
          {steps.map((s, i) => (
            <button
              key={i}
              onClick={() => handleStepClick(i)}
              className="flex-1 group text-left px-1 sm:px-2 min-w-0"
            >
              {/* Connector line + progress */}
              <div className="relative h-1 rounded-full bg-[#CCCCCC] dark:bg-[#3A4750] mb-4 overflow-hidden">
                {active === i && (
                  <motion.div
                    className="absolute inset-y-0 left-0 bg-[#FFB700] rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                )}
                {i < active && (
                  <div className="absolute inset-0 bg-[#FFB700]/40 rounded-full" />
                )}
              </div>

              {/* Step number + label */}
              <div
                className={`transition-all duration-300 ${
                  active === i ? "opacity-100" : "opacity-40 group-hover:opacity-60"
                }`}
              >
                <div
                  className={`text-xs font-bold mb-1 transition-colors ${
                    active === i ? "text-[#FFB700]" : "text-[#0f0f0f]/60 dark:text-[#7A8E98]"
                  }`}
                >
                  {s.number}
                </div>
                <div
                  className={`text-[11px] sm:text-sm font-semibold leading-tight transition-colors ${
                    active === i ? "text-[#0f0f0f] dark:text-white" : "text-[#0f0f0f]/60 dark:text-[#8EA0AA]"
                  }`}
                    style={{fontFamily: "var(--font-helvatica-neue)"}}>

                  {s.label}
                </div>
              </div>
            </button>
          ))}
        </motion.div>

        {/* Main content area */}
        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Left: text + stats */}
          <div className="lg:col-span-2 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3 className="text-2xl md:text-3xl font-bold text-[#0f0f0f] dark:text-white mb-4 leading-tight" style={{fontFamily: "var(--font-helvatica-neue)"}}>
                  {steps[active].headline}
                </h3>
                <p className="text-[#0f0f0f]/60 dark:text-[#8EA0AA] text-sm leading-relaxed mb-8" style={{fontFamily: "var(--font-jost)"}}>
                  {steps[active].description}
                </p>

                {/* Bullet points */}
                <div className={steps[active].bullets.length > 4 ? "grid grid-cols-2 gap-3" : "flex flex-col gap-3.5"}>
                  {steps[active].bullets.map((bullet, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.35, delay: i * 0.06 }}
                      className="flex items-start gap-3"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#FFB700] shrink-0 mt-[0.35rem]" />
                      <span className="text-[0.9rem] font-medium text-[#0f0f0f] dark:text-[#EEEEEE] leading-snug">
                        {bullet}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: GIF display */}
          <div
            className="lg:col-span-3"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="relative rounded-2xl border border-[#D4D4D4] dark:border-[#445060] bg-[#EEEEEE] dark:bg-[#3A4750] overflow-hidden shadow-md dark:shadow-2xl dark:shadow-black/40">
              {/* Top yellow line */}
              <div
                className="absolute inset-x-0 top-0 h-px z-10"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,183,0,0.5), transparent)",
                }}
              />

              {/* Browser bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-[#D4D4D4] dark:border-[#303841] bg-[#F0F0F0] dark:bg-[#445060]">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#d4d4d8] dark:bg-white/20" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#d4d4d8] dark:bg-white/20" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#d4d4d8] dark:bg-white/20" />
                </div>
                <div className="ml-3 flex-1 bg-[#ebebeb] dark:bg-[#3A4750] rounded px-3 py-1 text-xs text-[#0f0f0f]/60 dark:text-[#A0B0BA]" style={{fontFamily: "var(--font-helvatica-neue)"}}>
                  app.valerionhealth.com
                </div>
                <div className="text-xs text-[#0f0f0f] dark:text-[#FFB700]/60 font-medium">
                  {steps[active].number}
                </div>
              </div>

              {/* GIF area */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.01 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative aspect-video bg-[#F6F6F6] dark:bg-[#3A4750] overflow-hidden"
                >
                  {steps[active].gifUrl ? (
                    /* ── Live GIF ── */
                    <img
                      src={steps[active].gifUrl}
                      alt={steps[active].gifLabel}
                      className="w-full h-full object-cover"
                      width={1280}
                      height={720}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                    />
                  ) : (
                    /* ── Placeholder ── */
                    <div className="flex flex-col items-center justify-center gap-4 text-center px-8 w-full h-full">
                      <div className="w-16 h-16 rounded-2xl bg-[#FFB700]/10 border border-[#FFB700]/20 flex items-center justify-center">
                        <span className="text-2xl font-bold text-[#FFB700]">
                          {steps[active].number}
                        </span>
                      </div>
                      <div className="text-[#0f0f0f] dark:text-white font-bold text-lg">
                        {steps[active].gifLabel}
                      </div>
                      <div className="text-xs text-[#0f0f0f]/60 dark:text-[#A0B0BA] border border-dashed border-[#d4d4d8] dark:border-[#445060] rounded-lg px-4 py-2">
                        Add gifUrl to show product demo
                      </div>
                    </div>
                  )}

                  {/* Corner step badge — always visible */}
                  <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-[#EEEEEE]/90 dark:bg-[#445060]/90 backdrop-blur-sm border border-[#FFB700]/20 rounded-lg px-3 py-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFB700] animate-pulse" />
                    <span className="text-xs text-[#0f0f0f] dark:text-[#FFB700] font-medium">
                      Step {steps[active].number}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Step dots */}
            <div className="flex items-center justify-center gap-2 mt-5">
              {steps.map((_, i) => (
                <button
                  key={i}
                  onClick={() => handleStepClick(i)}
                  className={`rounded-full transition-all duration-300 ${
                    active === i
                      ? "w-6 h-1.5 bg-[#FFB700]"
                      : "w-1.5 h-1.5 bg-[#d4d4d8] dark:bg-[#445060] hover:bg-[#9ca3af] dark:hover:bg-[#556070]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Delivery models — the Valerion Advantage is available three ways */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm"
        >
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#0f0f0f]/60 dark:text-[#8EA0AA] mr-1" style={{fontFamily: "var(--font-helvatica-neue)"}}>
            Delivered Your Way
          </span>
          {["Services-only", "Technology-only", "Hybrid (services + technology)"].map((m) => (
            <span
              key={m}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold
                         bg-white dark:bg-[#303841] border border-[#D4D4D4] dark:border-[#445060]
                         text-[#0f0f0f] dark:text-[#B0BFC8]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFB700]" />
              {m}
            </span>
          ))}
        </motion.div>

        {/* CTA — full-width centered */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center mt-8"
        >
          <Link
            href="/contact#demo"
            className="group flex items-center gap-2 px-8 py-4 bg-[#FFB700] text-black font-bold text-base rounded-xl
                       hover:bg-[#e0b010] transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]
                       relative overflow-hidden"
          >
            <span className="relative z-10">Book a Free Demo</span>
            <ArrowRight size={15} className="relative z-10 group-hover:translate-x-0.5 transition-transform" />
            <span className="absolute inset-0 -skew-x-12 translate-x-[-110%] group-hover:translate-x-[110%] transition-transform duration-500 bg-white/20" />
          </Link>
        </motion.div>
      </div>

      {/* <MetricsStrip /> — add back later */}

      {/* Ticker — add back later */}
      {/*
      <div className="w-full border-t border-[#E4E4E4] dark:border-[#445060] py-4 overflow-hidden">
        <div className="flex gap-12 w-max" style={{ animation: "marquee 22s linear infinite" }}>
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="text-xs text-[#0f0f0f]/60 dark:text-[#7A8E98] whitespace-nowrap flex items-center gap-3">
              <span className="w-1 h-1 rounded-full bg-[#FFB700]/40 inline-block" />
              {item}
            </span>
          ))}
        </div>
      </div>
      */}
    </section>
  );
}
