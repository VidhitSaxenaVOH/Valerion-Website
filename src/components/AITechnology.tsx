"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  FileInput, Brain, ShieldAlert, Sparkles, UserCheck,
  FileCheck, ArrowRight,
} from "lucide-react";
import Link from "next/link";
import SectionBadge from "./SectionBadge";

const steps = [
  {
    number: "01",
    icon: FileInput,
    tag: "Intake",
    title: "Documents Enter the Platform",
    desc: "Records, charts, and claims arrive through direct EHR integration or secure upload — no manual handoffs, no spreadsheets.",
  },
  {
    number: "02",
    icon: Brain,
    tag: "AI",
    title: "AI Reviews & Extracts",
    desc: "The AI reads every record and pulls out diagnoses, procedures, medications, and clinical indicators in seconds.",
  },
  {
    number: "03",
    icon: ShieldAlert,
    tag: "AI",
    title: "Risks & Compliance Flagged",
    desc: "Coding risks, documentation gaps, and compliance issues are surfaced before any claim reaches a payer.",
  },
  {
    number: "04",
    icon: Sparkles,
    tag: "AI",
    title: "Revenue Opportunities Surfaced",
    desc: "Missed codes, undercoded conditions, and HCC capture opportunities are identified and ranked by revenue impact.",
  },
  {
    number: "05",
    icon: UserCheck,
    tag: "Human",
    title: "Experts Validate & Finalise",
    desc: "Certified coders and clinical specialists review every AI finding, confirm accuracy, and finalise each claim.",
  },
];

const NODE = 54;
const STEP_MS = 2200;

export default function AITechnology() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  useEffect(() => { pausedRef.current = paused; }, [paused]);

  useEffect(() => {
    if (reduce || !inView) return;
    const id = setInterval(() => {
      if (pausedRef.current) return;
      setActive((i) => (i + 1) % steps.length);
    }, STEP_MS);
    return () => clearInterval(id);
  }, [reduce, inView]);

  return (
    <section className="relative py-20 overflow-hidden" style={{ background: "#2C353D" }}>
      {/* Engine-room ambience */}
      <div className="absolute inset-x-0 top-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(255,199,23,0.25), transparent)" }} />
      <div className="absolute inset-x-0 bottom-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(255,199,23,0.15), transparent)" }} />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(255,199,23,0.08) 0%, transparent 60%)" }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)", backgroundSize: "64px 64px", opacity: 0.03 }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12"
        >
          <SectionBadge onDark className="mb-5">AI &amp; Technology</SectionBadge>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-5 leading-tight">
            Meet the Valerion{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #c49010, #FFC717, #ffe066, #FFC717, #c49010)",
                backgroundSize: "300% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                animation: reduce ? undefined : "shimmer 4s linear infinite",
              }}
            >
              Revenue Protection Engine
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-[#9CB0BB] text-base leading-relaxed">
            Unlike traditional outsourcing, every record runs through an AI review
            layer before a human expert signs off — catching errors and surfacing
            revenue at each step.
          </p>
        </motion.div>

        {/* Pipeline */}
        <div ref={ref} className="relative">
          {/* End caps + nodes row */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-start gap-5 lg:gap-0">

            {/* IN cap */}
            <div className="hidden lg:flex flex-col items-center justify-start pt-1 pr-3 flex-shrink-0">
              <div className="flex items-center justify-center w-11 h-11 rounded-xl border border-[#3F4C57] bg-[#222A31]">
                <FileInput size={16} className="text-[#7A8E98]" />
              </div>
              <span className="mt-2 text-[9px] uppercase tracking-[0.16em] text-[#7A8E98] font-bold">Record in</span>
            </div>

            {/* Steps */}
            <div className="relative flex-1">
              {/* Connecting line (desktop) */}
              <div
                className="hidden lg:block absolute z-0"
                style={{ top: `${NODE / 2}px`, left: `calc(10% + ${NODE / 2}px)`, right: `calc(10% + ${NODE / 2}px)`, height: 2 }}
              >
                <div className="absolute inset-0 bg-[#3A4750] rounded-full" />
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full"
                  style={{ background: "linear-gradient(90deg, #FFC717, #ffe066)" }}
                  initial={{ width: "0%" }}
                  animate={inView ? { width: "100%" } : { width: "0%" }}
                  transition={{ duration: 1.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                />
                {/* Traveling token */}
                {!reduce && inView && (
                  <motion.span
                    className="absolute -top-[3px] w-2 h-2 rounded-full bg-white"
                    style={{ boxShadow: "0 0 10px rgba(255,199,23,0.9)" }}
                    animate={{ left: ["0%", "100%"] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: 1.6 }}
                  />
                )}
              </div>

              <div
                className="grid grid-cols-1 lg:grid-cols-5 gap-5 lg:gap-3"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
              >
                {steps.map((s, i) => {
                  const Icon = s.icon;
                  const isHuman = s.tag === "Human";
                  const isAI = s.tag === "AI";
                  const isActive = active === i;
                  return (
                    <button
                      key={s.number}
                      onClick={() => setActive(i)}
                      onMouseEnter={() => setActive(i)}
                      className="relative flex flex-col items-center text-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC717]/60 rounded-2xl"
                      aria-pressed={isActive}
                    >
                      {/* Node */}
                      <div
                        className="relative z-10 flex items-center justify-center rounded-full mb-5 shrink-0 transition-all duration-300"
                        style={{
                          width: NODE,
                          height: NODE,
                          background: isHuman ? "linear-gradient(135deg, #FFC717 0%, #e0a800 100%)" : isActive ? "#384450" : "#222A31",
                          border: isHuman ? "2px solid #FFC717" : isActive ? "2px solid rgba(255,199,23,0.7)" : "2px solid #3A4750",
                          boxShadow: isHuman || isActive ? "0 0 22px rgba(245,197,24,0.35)" : "none",
                        }}
                      >
                        <Icon size={21} className={isHuman ? "text-[#303841]" : "text-[#FFC717]"} />
                      </div>

                      {/* Card */}
                      <div
                        className="w-full p-4 rounded-2xl border transition-all duration-300"
                        style={{
                          background: isHuman ? "rgba(245,197,24,0.07)" : isActive ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.025)",
                          borderColor: isHuman ? "rgba(245,197,24,0.35)" : isActive ? "rgba(255,199,23,0.4)" : "#384450",
                        }}
                      >
                        <div className="flex items-center justify-center gap-2 mb-2.5">
                          <span className="text-[10px] font-bold text-[#67757F]">{s.number}</span>
                          {isAI && (
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-white/[0.06] text-[#9CB0BB] border border-white/10">AI</span>
                          )}
                          {isHuman && (
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-[#FFC717] text-[#303841]">Human</span>
                          )}
                          {!isAI && !isHuman && (
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-white/8 text-[#9CB0BB] border border-white/10">{s.tag}</span>
                          )}
                        </div>
                        <h3 className="text-[13px] font-bold text-white mb-2 leading-snug">{s.title}</h3>
                        <p className="text-[11.5px] text-[#8EA0AA] leading-relaxed">{s.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* OUT cap */}
            <div className="hidden lg:flex flex-col items-center justify-start pt-1 pl-3 flex-shrink-0">
              <div className="flex items-center justify-center w-11 h-11 rounded-xl border border-[#FFC717]/40 bg-[#FFC717]/10">
                <FileCheck size={16} className="text-[#FFC717]" />
              </div>
              <span className="mt-2 text-[9px] uppercase tracking-[0.16em] text-[#FFC717]/80 font-bold">Claim out</span>
            </div>
          </div>
        </div>

        {/* Differentiation footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 pt-9 border-t border-[#3A4750] flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8 text-center"
        >
          <p className="text-sm text-[#9CB0BB]">
            <span className="text-white font-bold">AI does the heavy lifting. Humans own the final call.</span>{" "}
            Run the engine as a managed service or license the technology for your own
            team — onshore, offshore, or blended.
          </p>
          <Link
            href="/contact#demo"
            className="flex items-center gap-2 px-6 py-2.5 bg-[#FFC717] text-[#303841] text-sm font-bold rounded-xl hover:bg-[#e0b010] transition-colors group shrink-0"
          >
            See It In Action
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
