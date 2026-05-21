"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STEP_DURATION = 5000;
const PROGRESS_STEP = 50;

const steps = [
  {
    number: "01",
    label: "Submit Clean Claims",
    headline: "99.7% Accuracy, First Time.",
    description:
      "Our certified coders review every claim before it leaves — ICD-10, CPT, modifiers — so your first-pass rate stays above 98% across all payers.",
    stats: [
      { value: "98.4%", label: "First-Pass Rate" },
      { value: "< 24hr", label: "Submission Speed" },
      { value: "30+", label: "Specialties Covered" },
    ],
    gifLabel: "Coding & Claim Submission Flow",
  },
  {
    number: "02",
    label: "Prevent Denials Proactively",
    headline: "Stop Denials Before They Happen.",
    description:
      "AI-powered pre-submission scrubbing flags missing authorizations, eligibility mismatches, and modifier errors — before a single claim is submitted.",
    stats: [
      { value: "-89%", label: "Denial Reduction" },
      { value: "95%+", label: "Issues Caught Pre-Claim" },
      { value: "$0", label: "Cost Per Prevented Denial" },
    ],
    gifLabel: "Denial Prevention & AI Scrubbing",
  },
  {
    number: "03",
    label: "Track Revenue in Real-Time",
    headline: "Full Visibility Into Every Dollar.",
    description:
      "Your RCM analytics dashboard gives you live KPIs, payer benchmarks, A/R aging, and trend analysis — so nothing hides in a spreadsheet.",
    stats: [
      { value: "2×", label: "Faster Collections" },
      { value: "$2B+", label: "Revenue Recovered" },
      { value: "Real-time", label: "Dashboard Reporting" },
    ],
    gifLabel: "RCM Analytics Dashboard",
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
    <section className="relative py-28 overflow-hidden bg-white dark:bg-[#0a0a0a]">
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 100%, rgba(245,197,24,0.06) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 40% 30% at 80% 20%, rgba(245,197,24,0.04) 0%, transparent 60%)",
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
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#f5c518]/10 border border-[#f5c518]/20 rounded-full text-xs text-[#92400e] dark:text-[#f5c518] mb-4">
            Our Process
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-[#303841] dark:text-white">
            The Valerion Workflow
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
              className="flex-1 group text-left px-2"
            >
              {/* Connector line + progress */}
              <div className="relative h-1 rounded-full bg-[#CCCCCC] dark:bg-[#3A4750] mb-4 overflow-hidden">
                {active === i && (
                  <motion.div
                    className="absolute inset-y-0 left-0 bg-[#f5c518] rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                )}
                {i < active && (
                  <div className="absolute inset-0 bg-[#f5c518]/40 rounded-full" />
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
                    active === i ? "text-[#f5c518]" : "text-[#607882] dark:text-[#7A8E98]"
                  }`}
                >
                  {s.number}
                </div>
                <div
                  className={`text-sm font-semibold transition-colors ${
                    active === i ? "text-[#303841] dark:text-white" : "text-[#3A4750] dark:text-[#8EA0AA]"
                  }`}
                >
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
                <h3 className="text-2xl md:text-3xl font-black text-[#303841] dark:text-white mb-4 leading-tight">
                  {steps[active].headline}
                </h3>
                <p className="text-[#3A4750] dark:text-[#8EA0AA] text-sm leading-relaxed mb-8">
                  {steps[active].description}
                </p>

                {/* Mini stats */}
                <div className="flex flex-col gap-4">
                  {steps[active].stats.map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: i * 0.08 }}
                      className="flex items-center gap-4"
                    >
                      <div className="text-2xl font-black text-[#f5c518] w-20 shrink-0">
                        {stat.value}
                      </div>
                      <div className="h-px flex-1 bg-[#CCCCCC] dark:bg-[#3A4750]" />
                      <div className="text-xs text-[#3A4750] dark:text-[#7A8E98] text-right w-28">
                        {stat.label}
                      </div>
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
            <div className="relative rounded-2xl border border-[#e4e4e7] dark:border-[#3A4750] bg-[#EEEEEE] dark:bg-[#303841] overflow-hidden shadow-md dark:shadow-2xl dark:shadow-black/50">
              {/* Top yellow line */}
              <div
                className="absolute inset-x-0 top-0 h-px z-10"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(245,197,24,0.5), transparent)",
                }}
              />

              {/* Browser bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-[#e4e4e7] dark:border-[#3A4750] bg-[#F0F0F0] dark:bg-[#3A4750]">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#d4d4d8] dark:bg-[#2a2a2a]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#d4d4d8] dark:bg-[#2a2a2a]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#d4d4d8] dark:bg-[#2a2a2a]" />
                </div>
                <div className="ml-3 flex-1 bg-[#ebebeb] dark:bg-[#3A4750] rounded px-3 py-1 text-xs text-[#3A4750] dark:text-[#667880]">
                  app.valerionhealth.com
                </div>
                <div className="text-xs text-[#92400e] dark:text-[#f5c518]/60 font-medium">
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
                  className="relative aspect-video flex items-center justify-center bg-[#F6F6F6] dark:bg-[#303841]"
                >
                  <div className="flex flex-col items-center gap-4 text-center px-8">
                    <div className="w-16 h-16 rounded-2xl bg-[#f5c518]/10 border border-[#f5c518]/20 flex items-center justify-center">
                      <span className="text-2xl font-black text-[#f5c518]">
                        {steps[active].number}
                      </span>
                    </div>
                    <div className="text-[#303841] dark:text-white font-bold text-lg">
                      {steps[active].gifLabel}
                    </div>
                    <div className="text-xs text-[#607882] dark:text-[#667880] border border-dashed border-[#d4d4d8] dark:border-[#3A4750] rounded-lg px-4 py-2">
                      Drop GIF here — replace this placeholder
                    </div>
                  </div>

                  {/* Corner step badge */}
                  <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-[#EEEEEE] dark:bg-[#303841] border border-[#f5c518]/20 rounded-lg px-3 py-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#f5c518] animate-pulse" />
                    <span className="text-xs text-[#92400e] dark:text-[#f5c518] font-medium">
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
                      ? "w-6 h-1.5 bg-[#f5c518]"
                      : "w-1.5 h-1.5 bg-[#d4d4d8] dark:bg-[#333] hover:bg-[#9ca3af] dark:hover:bg-[#555]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
