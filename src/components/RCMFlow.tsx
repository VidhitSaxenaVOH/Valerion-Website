"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion } from "framer-motion";
import {
  ShieldX, Code2, FileText, AlertTriangle, Clock,
  ArrowRight, ArrowDown, Check,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";
import SectionBadge from "./SectionBadge";

const DURATION = 4800;

/* Each stage tells one story: the market gap → how Valerion fixes it → what improves. */
const stages = [
  {
    id: "denials",
    icon: ShieldX,
    gap: "Claim Denials",
    gapStat: "~35% industry avg",
    gapPain: "Claims bounce back after submission — staff rework piles up and cash stalls in A/R.",
    fixTitle: "Proactive Denial Prevention",
    fixHow: "Every claim is AI-scrubbed before it reaches a payer, then a certified coder validates each edit.",
    services: ["AI Pre-Scrub", "Eligibility", "Denial Mgmt"],
    value: "89%",
    outLabel: "Fewer Denials",
    outSub: "first-pass clean rate up to 98%",
  },
  {
    id: "coding",
    icon: Code2,
    gap: "Coding Errors",
    gapStat: "~15% error rate",
    gapPain: "Mis-keyed ICD-10 / CPT codes trigger rejections, audits, and lost reimbursement.",
    fixTitle: "Certified Coding + AI Extraction",
    fixHow: "AI extracts every diagnosis and procedure; AAPC / AHIMA-certified coders confirm accuracy.",
    services: ["Medical Coding", "AI Extraction", "Auditing"],
    value: "99.7%",
    outLabel: "Coding Accuracy",
    outSub: "across 30+ specialties",
  },
  {
    id: "documentation",
    icon: FileText,
    gap: "Documentation Gaps",
    gapStat: "Undercoded conditions",
    gapPain: "Thin clinical notes leave HCC and risk factors uncaptured — money left on the table.",
    fixTitle: "Clinical Documentation Improvement",
    fixHow: "CDI specialists close documentation gaps at the point of care to capture every risk factor.",
    services: ["CDI", "Risk Adjustment", "HCC Capture"],
    value: "$2B+",
    outLabel: "Revenue Recovered",
    outSub: "for 200+ organizations",
  },
  {
    id: "compliance",
    icon: AlertTriangle,
    gap: "Compliance Exposure",
    gapStat: "Often undetected",
    gapPain: "Silent compliance gaps surface as costly audits, write-offs, and RAC takebacks.",
    fixTitle: "Audit & Compliance Layer",
    fixHow: "Continuous audits and a HIPAA / ISO 27001 framework catch risk before payers do.",
    services: ["Auditing", "RAC Defense", "HIPAA / ISO"],
    value: "100%",
    outLabel: "Audit Ready",
    outSub: "HIPAA & ISO 27001 certified",
  },
  {
    id: "staffing",
    icon: Clock,
    gap: "Staffing & Backlogs",
    gapStat: "45-day A/R holds",
    gapPain: "Coder shortages and DNFB backlogs slow the entire revenue cycle to a crawl.",
    fixTitle: "Onshore + Offshore Capacity",
    fixHow: "24/7 onshore-led, offshore-scaled teams clear backlogs and hold turnaround to 24 hours.",
    services: ["24/7 Teams", "Staff Augmentation", "Analytics"],
    value: "24hr",
    outLabel: "Turnaround Time",
    outSub: "DNFB closed faster",
  },
];

const ROSE = "#E0808C";   // muted "leak / problem" accent
const GREEN = "#3FB984";  // muted "resolved" accent

/* Thin animated link between the three stages. Horizontal on desktop, a down arrow on mobile. */
function Connector({ reduce }: { reduce: boolean | null }) {
  return (
    <div className="flex lg:flex-col items-center justify-center py-1.5 lg:py-0 lg:w-9 flex-shrink-0">
      <div className="hidden lg:block relative w-full h-px bg-[#D4D4D4] dark:bg-[#445060]">
        {!reduce && (
          <motion.span
            className="absolute -top-[3px] w-1.5 h-1.5 rounded-full bg-[#FFB700]"
            style={{ boxShadow: "0 0 8px rgba(255,183,0,0.7)" }}
            animate={{ left: ["-4%", "100%"], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
      </div>
      <ArrowDown className="lg:hidden text-[#FFB700]" size={18} />
    </div>
  );
}

function StageLabel({ step, label, color }: { step: string; label: string; color: string }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <span
        className="w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-bold flex-shrink-0"
        style={{ background: `${color}1f`, color, border: `1px solid ${color}40` }}
      >
        {step}
      </span>
      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#0f0f0f]/60 dark:text-[#8EA0AA]">
        {label}
      </span>
    </div>
  );
}

export default function RCMFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const reduce = useReducedMotion();

  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => { pausedRef.current = paused; }, [paused]);

  useEffect(() => {
    if (reduce || !inView) return;
    const step = 40;
    const inc = (step / DURATION) * 100;
    const p = setInterval(() => {
      if (pausedRef.current) return;
      setProgress((v) => Math.min(v + inc, 100));
    }, step);
    const a = setInterval(() => {
      if (pausedRef.current) return;
      setActive((i) => (i + 1) % stages.length);
      setProgress(0);
    }, DURATION);
    return () => { clearInterval(p); clearInterval(a); };
  }, [reduce, inView]);

  const select = (i: number) => { setActive(i); setProgress(0); };

  const cur = stages[active];
  const ActiveIcon = cur.icon;

  return (
    <section className="py-16 bg-[#F5F5F5] dark:bg-[#3A4750] relative overflow-hidden">
      {/* Soft neutral ambience — only a faint brand wash near the centre */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDark
            ? "radial-gradient(ellipse 55% 45% at 50% 42%, rgba(255,183,0,0.05) 0%, transparent 70%)"
            : "radial-gradient(ellipse 60% 50% at 50% 42%, rgba(48,56,65,0.04) 0%, transparent 70%)",
        }}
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
          <SectionBadge variant="eyebrow" code="05" className="mb-4">See It In Action</SectionBadge>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-none text-[#0f0f0f] dark:text-[#EEEEEE]">
            From Revenue Leak
            <br />
            <span className="text-[#FFB700]">to Recovered Revenue</span>
          </h2>
          <p className="text-[#0f0f0f]/60 dark:text-[#A0B0BA] text-base mt-4 max-w-xl mx-auto leading-relaxed">
            Pick a revenue leak below to see how our engine fixes it — and the
            measurable result it delivers.
          </p>
        </motion.div>

        {/* Interactive triptych */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 36 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="rounded-2xl border bg-white dark:bg-[#303841] overflow-hidden"
          style={{
            borderColor: isDark ? "#445060" : "#D4D4D4",
            boxShadow: isDark
              ? "0 24px 64px rgba(0,0,0,0.35)"
              : "0 20px 60px rgba(48,56,65,0.12)",
          }}
        >
          {/* Thin top accent */}
          <div
            className="h-[2px]"
            style={{ background: "linear-gradient(90deg, transparent, #FFB700 50%, transparent)" }}
          />

          <div className="flex flex-col lg:flex-row lg:items-stretch p-5 sm:p-7 gap-2 lg:gap-0">

            {/* ── STAGE 1 — The Gap ── */}
            <div className="flex-1 min-w-0">
              <StageLabel step="1" label="Where Revenue Leaks" color={ROSE} />

              <div className="flex flex-col gap-2" role="tablist" aria-label="Revenue leaks">
                {stages.map((s, i) => {
                  const Icon = s.icon;
                  const isActive = active === i;
                  return (
                    <button
                      key={s.id}
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => select(i)}
                      className="group relative text-left rounded-xl border p-3 cursor-pointer transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB700]/60"
                      style={{
                        background: isActive
                          ? isDark ? "#3A4750" : "#FFFFFF"
                          : isDark ? "rgba(255,255,255,0.02)" : "#F7F7F7",
                        borderColor: isActive
                          ? "rgba(255,183,0,0.55)"
                          : isDark ? "#445060" : "#E4E4E4",
                        boxShadow: isActive
                          ? isDark ? "0 0 0 1px rgba(255,183,0,0.25)" : "0 6px 18px rgba(48,56,65,0.08)"
                          : "none",
                      }}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors"
                          style={{
                            background: isActive ? "rgba(255,183,0,0.14)" : isDark ? "#445060" : "#EEEEEE",
                            border: `1px solid ${isActive ? "rgba(255,183,0,0.4)" : "transparent"}`,
                          }}
                        >
                          <Icon size={15} style={{ color: isActive ? "#FFB700" : isDark ? "#7A8E98" : "#607882" }} />
                        </span>
                        <div className="min-w-0">
                          <div
                            className="text-[13px] font-semibold leading-tight"
                            style={{ color: isActive ? (isDark ? "#FFFFFF" : "#303841") : (isDark ? "#B0BFC8" : "#3A4750") }}
                          >
                            {s.gap}
                          </div>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <span className="w-1 h-1 rounded-full" style={{ background: ROSE }} />
                            <span className="text-[10px]" style={{ color: isDark ? "#7A8E98" : "#607882" }}>
                              {s.gapStat}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Active-only progress bar */}
                      {isActive && !reduce && (
                        <div className="mt-3 h-0.5 rounded-full overflow-hidden" style={{ background: isDark ? "#445060" : "#E4E4E4" }}>
                          <div className="h-full bg-[#FFB700] rounded-full" style={{ width: `${progress}%` }} />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <Connector reduce={reduce} />

            {/* ── STAGE 2 — The Fix (engine) ── */}
            <div className="lg:w-[300px] flex-shrink-0">
              <StageLabel step="2" label="How Valerion Fixes It" color="#FFB700" />

              <div
                className="rounded-xl border p-5 lg:h-[calc(100%-2.25rem)] relative overflow-hidden"
                style={{
                  background: isDark ? "rgba(255,183,0,0.04)" : "#FFFCF2",
                  borderColor: "rgba(255,183,0,0.3)",
                }}
              >
                {/* Pulsing engine core */}
                <div className="flex justify-center mb-4">
                  <motion.div
                    animate={reduce ? {} : { boxShadow: [
                      "0 0 0 rgba(255,183,0,0)",
                      "0 0 26px rgba(255,183,0,0.45)",
                      "0 0 0 rgba(255,183,0,0)",
                    ] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                    className="w-14 h-14 rounded-2xl flex items-center justify-center"
                    style={{
                      background: isDark ? "rgba(255,183,0,0.16)" : "#303841",
                      border: `2px solid ${isDark ? "rgba(255,183,0,0.65)" : "#FFB700"}`,
                    }}
                  >
                    <span className="text-2xl font-bold text-[#FFB700]">V</span>
                  </motion.div>
                </div>

                {/* Active fix content */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={cur.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <ActiveIcon size={14} className="text-[#FFB700]" />
                      <h3 className="text-sm font-bold text-[#0f0f0f] dark:text-white text-center leading-tight">
                        {cur.fixTitle}
                      </h3>
                    </div>
                    <p className="text-sm text-[#0f0f0f]/60 dark:text-[#A0B0BA] leading-relaxed text-center mb-4">
                      {cur.fixHow}
                    </p>

                    <div className="flex flex-wrap justify-center gap-1.5">
                      {cur.services.map((svc, i) => (
                        <motion.span
                          key={svc}
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: 0.08 + i * 0.07 }}
                          className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide"
                          style={{
                            background: isDark ? "rgba(255,183,0,0.12)" : "#FFF4CC",
                            color: isDark ? "#FFB700" : "#8A6A00",
                            border: "1px solid rgba(255,183,0,0.3)",
                          }}
                        >
                          {svc}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* AI + Human signature */}
                <div className="mt-5 pt-4 border-t flex items-center justify-center gap-2 text-[9px] font-semibold uppercase tracking-[0.12em]"
                  style={{ borderColor: isDark ? "rgba(255,183,0,0.18)" : "#F0E4B8" }}
                >
                  <span className="text-[#0f0f0f]/60 dark:text-[#8EA0AA]">AI-Augmented</span>
                  <span className="text-[#FFB700]">+</span>
                  <span className="text-[#0f0f0f]/60 dark:text-[#8EA0AA]">Human-Led</span>
                </div>
              </div>
            </div>

            <Connector reduce={reduce} />

            {/* ── STAGE 3 — What Improves ── */}
            <div className="flex-1 min-w-0">
              <StageLabel step="3" label="What Improves" color={GREEN} />

              <div
                className="rounded-xl border p-6 lg:h-[calc(100%-2.25rem)] flex flex-col justify-center relative overflow-hidden"
                style={{
                  background: isDark ? "#3A4750" : "#FFFFFF",
                  borderColor: isDark ? "#445060" : "#E4E4E4",
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={cur.id}
                    initial={{ opacity: 0, scale: 0.96, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 1.02, y: -8 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="text-center"
                  >
                    <div
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full mb-4 text-[10px] font-bold"
                      style={{ background: `${GREEN}1a`, color: GREEN, border: `1px solid ${GREEN}33` }}
                    >
                      <Check size={11} strokeWidth={3} />
                      Resolved
                    </div>
                    <div className="text-5xl md:text-6xl font-bold text-[#FFB700] leading-none tabular-nums mb-2">
                      {cur.value}
                    </div>
                    <div className="text-sm font-bold text-[#0f0f0f] dark:text-white mb-1">
                      {cur.outLabel}
                    </div>
                    <div className="text-xs text-[#0f0f0f]/60 dark:text-[#8EA0AA] leading-relaxed max-w-[16rem] mx-auto">
                      {cur.outSub}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Mini outcome dots — show all 5, highlight active */}
                <div className="flex items-center justify-center gap-1.5 mt-6">
                  {stages.map((s, i) => (
                    <button
                      key={s.id}
                      onClick={() => select(i)}
                      aria-label={`Show ${s.gap} outcome`}
                      className="cursor-pointer rounded-full transition-all duration-300"
                      style={{
                        width: active === i ? 20 : 6,
                        height: 6,
                        background: active === i ? "#FFB700" : isDark ? "#556070" : "#D4D4D4",
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom trust bar */}
          <div
            className="flex flex-wrap items-center gap-x-6 gap-y-2 px-6 py-3.5 border-t"
            style={{ borderColor: isDark ? "#445060" : "#E4E4E4", background: isDark ? "#2C353D" : "#FAFAFA" }}
          >
            {["HIPAA Compliant", "ISO 27001 Certified", "200+ Organizations", "Since 2004"].map((t) => (
              <span key={t} className="flex items-center gap-1.5 text-[11px] text-[#0f0f0f]/60 dark:text-[#8EA0AA]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FFB700]/70" />
                {t}
              </span>
            ))}
            <a
              href="/contact#demo"
              className="ml-auto inline-flex items-center gap-1.5 text-[12px] font-bold text-[#0f0f0f] dark:text-[#FFB700] hover:gap-2.5 transition-all group"
            >
              See it on your data
              <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
