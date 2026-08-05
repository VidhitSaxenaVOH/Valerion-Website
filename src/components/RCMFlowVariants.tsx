/* eslint-disable react-hooks/static-components */
"use client";

import { useState, useEffect, useRef, Fragment } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ShieldX, Code2, FileText, AlertTriangle, Clock,
  ArrowRight, ArrowDown, Check,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";
import SectionBadge from "./SectionBadge";

const ROSE = "#E0808C";
const GREEN = "#3FB984";

const stages = [
  { id: "denials", icon: ShieldX, gap: "Claim Denials", gapStat: "~35% industry avg",
    fixTitle: "Proactive Denial Prevention", services: ["AI Pre-Scrub", "Eligibility", "Denial Mgmt"],
    value: "89%", outLabel: "Fewer Denials", outSub: "first-pass clean rate up to 98%" },
  { id: "coding", icon: Code2, gap: "Coding Errors", gapStat: "~15% error rate",
    fixTitle: "Certified Coding + AI Extraction", services: ["Medical Coding", "AI Extraction", "Auditing"],
    value: "99.7%", outLabel: "Coding Accuracy", outSub: "across 30+ specialties" },
  { id: "documentation", icon: FileText, gap: "Documentation Gaps", gapStat: "Undercoded conditions",
    fixTitle: "Clinical Documentation Improvement", services: ["CDI", "Risk Adjustment", "HCC Capture"],
    value: "$2B+", outLabel: "Revenue Recovered", outSub: "for 200+ organizations" },
  { id: "compliance", icon: AlertTriangle, gap: "Compliance Exposure", gapStat: "Often undetected",
    fixTitle: "Audit & Compliance Layer", services: ["Auditing", "RAC Defense", "HIPAA / ISO"],
    value: "100%", outLabel: "Audit Ready", outSub: "HIPAA & ISO 27001 certified" },
  { id: "staffing", icon: Clock, gap: "Staffing & Backlogs", gapStat: "45-day A/R holds",
    fixTitle: "Onshore + Offshore Capacity", services: ["24/7 Teams", "Staff Augmentation", "Analytics"],
    value: "24hr", outLabel: "Turnaround Time", outSub: "DNFB closed faster" },
];

function ColLabel({ step, label, color }: { step: string; label: string; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-black flex-shrink-0"
        style={{ background: `${color}1f`, color, border: `1px solid ${color}40` }}>{step}</span>
      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#607882] dark:text-[#8EA0AA]">{label}</span>
    </div>
  );
}

/* ─────────────────────────  VARIANT A — Full Flow Map  ───────────────────────── */
function VariantA({ isDark }: { isDark: boolean }) {
  const ROW = "1.05fr 26px 1.35fr 26px 0.95fr";
  const cellBase = "rounded-xl border p-3.5 transition-all duration-200 h-full flex flex-col justify-center";

  return (
    <div
      className="rounded-2xl border overflow-hidden"
      style={{
        borderColor: isDark ? "#445060" : "#D4D4D4",
        background: isDark ? "#303841" : "#FFFFFF",
        boxShadow: isDark ? "0 24px 64px rgba(0,0,0,0.3)" : "0 18px 50px rgba(48,56,65,0.10)",
      }}
    >
      <div className="h-[2px]" style={{ background: "linear-gradient(90deg, transparent, #FFC717 50%, transparent)" }} />

      <div className="p-5 sm:p-6">
        {/* Column headers — desktop */}
        <div className="hidden lg:grid mb-3" style={{ gridTemplateColumns: ROW }}>
          <ColLabel step="1" label="Where Revenue Leaks" color={ROSE} />
          <span />
          <ColLabel step="2" label="How Valerion Fixes It" color="#FFC717" />
          <span />
          <ColLabel step="3" label="What Improves" color={GREEN} />
        </div>

        {/* Rows */}
        <div className="flex flex-col">
          {stages.map((s, idx) => {
            const Icon = s.icon;
            return (
              <Fragment key={s.id}>
                {idx > 0 && (
                  <div className="my-3 h-px w-full" style={{ background: isDark ? "#445060" : "#E4E4E4" }} />
                )}
                <div
                  className="group flex flex-col lg:grid lg:items-stretch gap-2 lg:gap-0"
                  style={{ gridTemplateColumns: ROW }}
                >
                {/* Leak */}
                <div className={cellBase}
                  style={{ background: isDark ? "rgba(255,255,255,0.02)" : "#F7F7F7", borderColor: isDark ? "#445060" : "#E4E4E4" }}>
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: isDark ? "#445060" : "#EEEEEE" }}>
                      <Icon size={15} style={{ color: isDark ? "#9CB0BB" : "#607882" }} />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[13px] font-semibold leading-tight" style={{ color: isDark ? "#FFFFFF" : "#303841" }}>{s.gap}</div>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="w-1 h-1 rounded-full" style={{ background: ROSE }} />
                        <span className="text-[10px]" style={{ color: isDark ? "#7A8E98" : "#607882" }}>{s.gapStat}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex items-center justify-center text-[#C7CDD2] dark:text-[#556070] group-hover:text-[#FFC717] transition-colors">
                  <ArrowRight size={16} className="hidden lg:block" />
                  <ArrowDown size={16} className="lg:hidden" />
                </div>

                {/* Fix */}
                <div className={cellBase}
                  style={{ background: isDark ? "rgba(255,199,23,0.05)" : "#FFFCF2", borderColor: "rgba(255,199,23,0.28)" }}>
                  <div className="text-[13px] font-bold mb-1.5" style={{ color: isDark ? "#FFFFFF" : "#303841" }}>{s.fixTitle}</div>
                  <div className="flex flex-wrap gap-1">
                    {s.services.map((svc) => (
                      <span key={svc} className="px-2 py-0.5 rounded text-[9.5px] font-bold uppercase tracking-wide"
                        style={{ background: isDark ? "rgba(255,199,23,0.1)" : "#FFF4CC", color: isDark ? "#FFC717" : "#8A6A00", border: "1px solid rgba(255,199,23,0.25)" }}>
                        {svc}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex items-center justify-center text-[#C7CDD2] dark:text-[#556070] group-hover:text-[#FFC717] transition-colors">
                  <ArrowRight size={16} className="hidden lg:block" />
                  <ArrowDown size={16} className="lg:hidden" />
                </div>

                {/* Outcome */}
                <div className={cellBase + " items-start"}
                  style={{ background: isDark ? "#3A4750" : "#FFFFFF", borderColor: isDark ? "#445060" : "#E4E4E4" }}>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black text-[#FFC717] leading-none tabular-nums">{s.value}</span>
                    <Check size={13} strokeWidth={3} style={{ color: GREEN }} />
                  </div>
                  <div className="text-[12px] font-bold mt-1" style={{ color: isDark ? "#FFFFFF" : "#303841" }}>{s.outLabel}</div>
                  <div className="text-[10px] mt-0.5" style={{ color: isDark ? "#7A8E98" : "#607882" }}>{s.outSub}</div>
                </div>
                </div>
              </Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────  VARIANT B — Fast Flow  ───────────────────────── */
const FAST_MS = 2000;

function VariantB({ isDark, reduce }: { isDark: boolean; reduce: boolean | null }) {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  useEffect(() => { pausedRef.current = paused; }, [paused]);

  useEffect(() => {
    if (reduce) return;
    const stepMs = 30;
    const inc = (stepMs / FAST_MS) * 100;
    const p = setInterval(() => { if (!pausedRef.current) setProgress((v) => Math.min(v + inc, 100)); }, stepMs);
    const a = setInterval(() => { if (!pausedRef.current) { setActive((i) => (i + 1) % stages.length); setProgress(0); } }, FAST_MS);
    return () => { clearInterval(p); clearInterval(a); };
  }, [reduce]);

  const select = (i: number) => { setActive(i); setProgress(0); };
  const cur = stages[active];
  const Icon = cur.icon;

  const Pulse = () => (
    <div className="hidden lg:flex items-center w-12 flex-shrink-0">
      <div className="relative w-full h-px" style={{ background: isDark ? "#445060" : "#D4D4D4" }}>
        {!reduce && (
          <motion.span className="absolute -top-[3px] w-1.5 h-1.5 rounded-full bg-[#FFC717]"
            style={{ boxShadow: "0 0 8px rgba(255,199,23,0.8)" }}
            animate={{ left: ["-6%", "100%"], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }} />
        )}
      </div>
    </div>
  );

  return (
    <div
      className="rounded-2xl border overflow-hidden"
      style={{
        borderColor: isDark ? "#445060" : "#D4D4D4",
        background: isDark ? "#303841" : "#FFFFFF",
        boxShadow: isDark ? "0 24px 64px rgba(0,0,0,0.3)" : "0 18px 50px rgba(48,56,65,0.10)",
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="h-[2px]" style={{ background: "linear-gradient(90deg, transparent, #FFC717 50%, transparent)" }} />

      <div className="p-5 sm:p-6">
        {/* Leak tabs */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1 mb-5">
          {stages.map((s, i) => {
            const TabIcon = s.icon;
            const on = active === i;
            return (
              <button key={s.id} onClick={() => select(i)}
                className="relative flex items-center gap-2 px-3 py-2 rounded-lg border whitespace-nowrap cursor-pointer transition-colors flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC717]/60"
                style={{
                  background: on ? (isDark ? "#3A4750" : "#FFFCF2") : (isDark ? "rgba(255,255,255,0.02)" : "#F7F7F7"),
                  borderColor: on ? "rgba(255,199,23,0.5)" : (isDark ? "#445060" : "#E4E4E4"),
                }}>
                <TabIcon size={13} style={{ color: on ? "#FFC717" : (isDark ? "#7A8E98" : "#607882") }} />
                <span className="text-[12px] font-semibold" style={{ color: on ? (isDark ? "#FFF" : "#303841") : (isDark ? "#9CB0BB" : "#3A4750") }}>{s.gap}</span>
                {on && !reduce && (
                  <span className="absolute left-2 right-2 bottom-1 h-[2px] rounded-full overflow-hidden" style={{ background: isDark ? "#445060" : "#E4E4E4" }}>
                    <span className="block h-full bg-[#FFC717] rounded-full" style={{ width: `${progress}%` }} />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Single horizontal track */}
        <div className="flex flex-col lg:flex-row lg:items-stretch gap-3 lg:gap-0">
          {/* Gap */}
          <div className="flex-1 rounded-xl border p-5 flex flex-col justify-center"
            style={{ background: isDark ? "rgba(255,255,255,0.02)" : "#F7F7F7", borderColor: isDark ? "#445060" : "#E4E4E4" }}>
            <ColLabel step="1" label="The Leak" color={ROSE} />
            <AnimatePresence mode="wait">
              <motion.div key={cur.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 8 }} transition={{ duration: 0.22 }} className="mt-3 flex items-center gap-3">
                <span className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: isDark ? "#445060" : "#EEEEEE" }}>
                  <Icon size={18} style={{ color: isDark ? "#9CB0BB" : "#607882" }} />
                </span>
                <div>
                  <div className="text-sm font-bold" style={{ color: isDark ? "#FFF" : "#303841" }}>{cur.gap}</div>
                  <div className="text-[11px]" style={{ color: ROSE }}>{cur.gapStat}</div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <Pulse />
          <div className="lg:hidden flex justify-center text-[#FFC717]"><ArrowDown size={16} /></div>

          {/* Engine */}
          <div className="lg:w-[260px] flex-shrink-0 rounded-xl border p-5 text-center"
            style={{ background: isDark ? "rgba(255,199,23,0.05)" : "#FFFCF2", borderColor: "rgba(255,199,23,0.3)" }}>
            <ColLabel step="2" label="The Fix" color="#FFC717" />
            <div className="flex justify-center my-3">
              <motion.div animate={reduce ? {} : { boxShadow: ["0 0 0 rgba(255,199,23,0)", "0 0 22px rgba(255,199,23,0.45)", "0 0 0 rgba(255,199,23,0)"] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: isDark ? "rgba(255,199,23,0.16)" : "#303841", border: `2px solid ${isDark ? "rgba(255,199,23,0.65)" : "#FFC717"}` }}>
                <span className="text-xl font-black text-[#FFC717]">V</span>
              </motion.div>
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={cur.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.22 }}>
                <div className="text-[13px] font-bold mb-2" style={{ color: isDark ? "#FFF" : "#303841" }}>{cur.fixTitle}</div>
                <div className="flex flex-wrap justify-center gap-1">
                  {cur.services.map((svc) => (
                    <span key={svc} className="px-2 py-0.5 rounded text-[9.5px] font-bold uppercase tracking-wide"
                      style={{ background: isDark ? "rgba(255,199,23,0.1)" : "#FFF4CC", color: isDark ? "#FFC717" : "#8A6A00", border: "1px solid rgba(255,199,23,0.25)" }}>{svc}</span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <Pulse />
          <div className="lg:hidden flex justify-center text-[#FFC717]"><ArrowDown size={16} /></div>

          {/* Outcome */}
          <div className="flex-1 rounded-xl border p-5 flex flex-col justify-center"
            style={{ background: isDark ? "#3A4750" : "#FFFFFF", borderColor: isDark ? "#445060" : "#E4E4E4" }}>
            <ColLabel step="3" label="The Result" color={GREEN} />
            <AnimatePresence mode="wait">
              <motion.div key={cur.id} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.02 }} transition={{ duration: 0.24 }} className="mt-3">
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full mb-2 text-[10px] font-bold" style={{ background: `${GREEN}1a`, color: GREEN, border: `1px solid ${GREEN}33` }}>
                  <Check size={10} strokeWidth={3} /> Resolved
                </div>
                <div className="text-4xl font-black text-[#FFC717] leading-none tabular-nums mb-1">{cur.value}</div>
                <div className="text-[13px] font-bold" style={{ color: isDark ? "#FFF" : "#303841" }}>{cur.outLabel}</div>
                <div className="text-[11px] mt-0.5" style={{ color: isDark ? "#8EA0AA" : "#607882" }}>{cur.outSub}</div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

const layoutTabs = [
  { key: "A" as const, label: "Full Flow Map", note: "All five leaks at once — nothing animates away, so the whole story is scannable instantly." },
  { key: "B" as const, label: "Fast Flow", note: "~2s per step with tabs to jump straight to any leak — no waiting to see the point." },
];

export default function RCMFlowVariants() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const reduce = useReducedMotion();
  const [tab, setTab] = useState<"A" | "B">("A");

  const activeNote = layoutTabs.find((t) => t.key === tab)!.note;

  return (
    <section className="py-14 bg-[#F5F5F5] dark:bg-[#3A4750] border-t border-dashed border-[#D4D4D4] dark:border-[#445060]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-6">
          <SectionBadge className="mb-3">Pick a Layout</SectionBadge>
          <h3 className="text-2xl md:text-3xl font-black text-[#303841] dark:text-white">
            Two faster ways to show the same flow
          </h3>
          <p className="text-sm text-[#607882] dark:text-[#8EA0AA] mt-2 max-w-xl mx-auto">
            Same content as the section above — switch between the two options below, then tell me which to keep.
          </p>
        </div>

        {/* Sticky A/B tab switcher — stays visible; switching is instant */}
        <div className="sticky top-16 z-20 -mx-6 px-6 py-3 mb-6 backdrop-blur-md border-y bg-[#F5F5F5]/85 dark:bg-[#3A4750]/85 border-[#E4E4E4] dark:border-[#445060]">
          <div className="flex items-center justify-center gap-2 sm:gap-3">
            {layoutTabs.map((t) => {
              const on = tab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTab(t.key)}
                  aria-pressed={on}
                  className="flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl border text-sm font-bold cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC717]/60"
                  style={{
                    background: on ? "#FFC717" : isDark ? "rgba(255,255,255,0.03)" : "#FFFFFF",
                    color: on ? "#303841" : isDark ? "#B0BFC8" : "#3A4750",
                    borderColor: on ? "#FFC717" : isDark ? "#445060" : "#D4D4D4",
                  }}
                >
                  <span
                    className="text-[10px] font-black px-1.5 py-0.5 rounded"
                    style={{
                      background: on ? "#303841" : "rgba(255,199,23,0.15)",
                      color: "#FFC717",
                    }}
                  >
                    {t.key}
                  </span>
                  <span className="hidden sm:inline">Option {t.key} — </span>
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Only the active variant renders */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            {tab === "A" ? <VariantA isDark={isDark} /> : <VariantB isDark={isDark} reduce={reduce} />}
          </motion.div>
        </AnimatePresence>

        <p className="text-center text-xs text-[#607882] dark:text-[#8EA0AA] mt-4">{activeNote}</p>
      </div>
    </section>
  );
}
