"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Code2, ShieldX, ClipboardCheck, FileSearch, BarChart3, FileCheck, AlertCircle,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";

const problems = [
  { label: "Denied Claims",       sub: "~35% industry avg" },
  { label: "Coding Inaccuracies", sub: "15% error rate"    },
  { label: "Auth Delays",         sub: "45-day hold avg"   },
  { label: "Compliance Exposure", sub: "Often undetected"  },
];

/* Light: dark-palette chips with yellow text — high contrast on #EEEEEE card */
/* Dark: yellow-opacity gradients on #303841 card */
const services = [
  {
    label: "Medical Coding", icon: Code2,
    light: { bg: "linear-gradient(135deg,#303841 0%,#3A4750 100%)", border: "#3A4750", text: "#FFC717" },
    dark:  { bg: "linear-gradient(135deg,rgba(245,197,24,0.22) 0%,rgba(245,197,24,0.07) 100%)", border: "rgba(245,197,24,0.55)", text: "#f5c518" },
  },
  {
    label: "Denial Mgmt", icon: ShieldX,
    light: { bg: "linear-gradient(135deg,#3A4750 0%,#303841 100%)", border: "#303841", text: "#FFC717" },
    dark:  { bg: "linear-gradient(135deg,rgba(245,197,24,0.07) 0%,rgba(245,197,24,0.22) 100%)", border: "rgba(245,197,24,0.45)", text: "#f5c518" },
  },
  {
    label: "Eligibility", icon: ClipboardCheck,
    light: { bg: "linear-gradient(180deg,#303841 0%,#3A4750 100%)", border: "#3A4750", text: "#FFC717" },
    dark:  { bg: "linear-gradient(180deg,rgba(245,197,24,0.18) 0%,rgba(245,197,24,0.06) 100%)", border: "rgba(245,197,24,0.50)", text: "#f5c518" },
  },
  {
    label: "CDI", icon: FileCheck,
    light: { bg: "linear-gradient(225deg,#3A4750 0%,#303841 100%)", border: "#303841", text: "#FFC717" },
    dark:  { bg: "linear-gradient(225deg,rgba(245,197,24,0.22) 0%,rgba(245,197,24,0.08) 100%)", border: "rgba(245,197,24,0.55)", text: "#f5c518" },
  },
  {
    label: "Auditing", icon: FileSearch,
    light: { bg: "linear-gradient(45deg,#303841 0%,#3A4750 100%)", border: "#3A4750", text: "#FFC717" },
    dark:  { bg: "linear-gradient(45deg,rgba(245,197,24,0.06) 0%,rgba(245,197,24,0.20) 100%)", border: "rgba(245,197,24,0.45)", text: "#f5c518" },
  },
  {
    label: "Analytics", icon: BarChart3,
    light: { bg: "linear-gradient(135deg,#3A4750 0%,#454F5A 100%)", border: "#3A4750", text: "#FFC717" },
    dark:  { bg: "linear-gradient(135deg,rgba(245,197,24,0.10) 0%,rgba(245,197,24,0.24) 100%)", border: "rgba(245,197,24,0.55)", text: "#f5c518" },
  },
];

const outcomes = [
  { value: "98.4%", label: "First-Pass Rate"   },
  { value: "−89%",  label: "Denial Reduction"  },
  { value: "$2B+",  label: "Revenue Recovered" },
  { value: "24 hr", label: "Avg Turnaround"    },
];

function FlowColumn({ delays = [0, 0.7, 1.4], isDark }: { delays?: number[]; isDark: boolean }) {
  return (
    <div
      className="hidden lg:block w-px self-stretch relative overflow-hidden flex-shrink-0"
      style={{ background: isDark ? "#3A4750" : "#D4D4D4" }}
    >
      {delays.map((d, i) => (
        <motion.div
          key={i}
          className="absolute left-0 w-full rounded-full"
          style={{
            height: 72,
            background: "linear-gradient(180deg,transparent,rgba(245,197,24,0.75),transparent)",
          }}
          animate={{ y: ["-72px", "600px"] }}
          transition={{ duration: 2.2, delay: d, repeat: Infinity, repeatDelay: 0.4, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

export default function RCMFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section className="py-28 bg-white dark:bg-[#0a0a0a] relative overflow-hidden">
      {/* Ambient glow — dark only */}
      {isDark && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 50% 50%, rgba(245,197,24,0.07) 0%, transparent 65%)",
          }}
        />
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#f5c518]/10 border border-[#f5c518]/20 rounded-full text-xs text-[#92400e] dark:text-[#f5c518] mb-4">
            How It Works
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-[#303841] dark:text-white leading-tight">
            The Valerion Revenue
            <br />
            <span className="text-[#f5c518]">Protection Engine</span>
          </h2>
          <p className="text-[#3A4750] dark:text-[#8EA0AA] text-base mt-4 max-w-lg mx-auto leading-relaxed">
            Your revenue challenges go in. Protected, maximized revenue comes out.
            Here&apos;s what happens in between.
          </p>
        </motion.div>

        {/* ── Platform card ── */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 36 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl overflow-hidden"
          style={{
            border: isDark ? "1px solid rgba(245,197,24,0.35)" : "1px solid #D4D4D4",
            boxShadow: isDark
              ? "0 0 80px rgba(245,197,24,0.08)"
              : "0 8px 40px rgba(48,56,65,0.12), 0 2px 8px rgba(48,56,65,0.06)",
            background: isDark ? "#303841" : "#EEEEEE",
          }}
        >
          {/* Top accent line */}
          <div
            className="h-px"
            style={{
              background:
                "linear-gradient(90deg,transparent,rgba(245,197,24,0.85) 50%,transparent)",
            }}
          />

          {/* ── Browser bar — dark palette in both modes ── */}
          <div
            className="flex items-center gap-3 px-4 py-3 border-b"
            style={{
              background: isDark ? "#3A4750" : "#303841",
              borderColor: isDark ? "#3A4750" : "#303841",
            }}
          >
            <div className="flex gap-1.5 flex-shrink-0">
              <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
              <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
              <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
            </div>
            <div
              className="flex-1 rounded px-3 py-1 text-[11px]"
              style={{
                background: isDark ? "rgba(0,0,0,0.25)" : "#3A4750",
                color: "rgba(255,255,255,0.6)",
              }}
            >
              platform.valerionhealth.com
            </div>
            <div className="hidden sm:flex items-center gap-4 text-[11px]">
              <span className="text-[#f5c518] border-b border-[#f5c518]/60 pb-px font-semibold">
                Claims
              </span>
              <span className="text-white/40">Analytics</span>
              <span className="text-white/40">Reports</span>
            </div>
            <div className="flex items-center gap-1.5 ml-2 flex-shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f5c518] animate-pulse" />
              <span className="text-[10px] text-[#f5c518]/80 hidden sm:inline">Live</span>
            </div>
          </div>

          {/* ── 3-column body ── */}
          <div className="flex flex-col lg:flex-row">
            {/* ── LEFT: Incoming challenges ── */}
            <div
              className="lg:w-56 flex-shrink-0 p-5 border-b lg:border-b-0"
              style={{ borderColor: isDark ? "#3A4750" : "#D4D4D4" }}
            >
              <p className="text-[9px] uppercase tracking-[0.18em] font-bold mb-4 flex items-center gap-1.5"
                style={{ color: isDark ? "#8EA0AA" : "#3A4750" }}
              >
                <AlertCircle size={9} style={{ color: isDark ? "rgba(245,197,24,0.7)" : "#FFC717" }} />
                Incoming Challenges
              </p>
              <div className="flex flex-col gap-2.5">
                {problems.map((p, i) => (
                  <motion.div
                    key={p.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.15 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                    className="p-3 rounded-xl transition-colors duration-200 cursor-default"
                    style={{
                      background: isDark ? "#3A4750" : "#ffffff",
                      border: isDark ? "1px solid #3A4750" : "1px solid #D4D4D4",
                    }}
                    whileHover={{
                      borderColor: isDark ? "rgba(245,197,24,0.3)" : "#FFC717",
                      transition: { duration: 0.2 },
                    }}
                  >
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: isDark ? "rgba(245,197,24,0.4)" : "#FFC717" }} />
                      <span className="text-xs font-medium leading-tight"
                        style={{ color: isDark ? "#CDD6DB" : "#303841" }}>
                        {p.label}
                      </span>
                    </div>
                    <p className="text-[10px] pl-3.5"
                      style={{ color: isDark ? "#7A8E98" : "#3A4750" }}>
                      {p.sub}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            <FlowColumn delays={[0, 0.7, 1.4]} isDark={isDark} />

            {/* ── CENTER: Valerion engine ── */}
            <div className="flex-1 p-6 relative">
              {/* Pulsing engine glow — dark only */}
              {isDark && (
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  animate={{ opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  style={{
                    background:
                      "radial-gradient(ellipse 75% 55% at 50% 50%, rgba(245,197,24,0.10) 0%, transparent 70%)",
                  }}
                />
              )}

              <p className="text-[9px] uppercase tracking-[0.18em] font-bold mb-5 text-center relative z-10"
                style={{ color: isDark ? "#f5c518" : "#FFC717" }}>
                Valerion RCM Engine
              </p>

              {/* Logo badge */}
              <div className="flex justify-center mb-6 relative z-10">
                <motion.div
                  animate={{
                    boxShadow: isDark
                      ? ["0 0 0px rgba(245,197,24,0)", "0 0 24px rgba(245,197,24,0.3)", "0 0 0px rgba(245,197,24,0)"]
                      : ["0 0 0px rgba(255,199,23,0)", "0 0 20px rgba(255,199,23,0.25)", "0 0 0px rgba(255,199,23,0)"],
                  }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                  style={{
                    width: 56, height: 56, borderRadius: 12,
                    background: isDark ? "rgba(245,197,24,0.25)" : "#303841",
                    border: `2px solid ${isDark ? "rgba(245,197,24,0.6)" : "#FFC717"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}
                >
                  <span className="text-xl font-black text-[#f5c518]">V</span>
                </motion.div>
              </div>

              {/* Service chip grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-5 relative z-10">
                {services.map((s, i) => {
                  const Icon = s.icon;
                  const chip = isDark ? s.dark : s.light;
                  return (
                    <motion.div
                      key={s.label}
                      initial={{ opacity: 0, scale: 0.82 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.45, delay: 0.3 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={{ scale: 1.03, transition: { duration: 0.15 } }}
                      className="flex items-center gap-1.5 px-3 py-2.5 rounded-lg text-[11px] font-bold uppercase tracking-wide cursor-default"
                      style={{
                        background: chip.bg,
                        border: `1px solid ${chip.border}`,
                        color: chip.text,
                      }}
                    >
                      <Icon size={10} />
                      {s.label}
                    </motion.div>
                  );
                })}
              </div>

              {/* Processing pulse row */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.9 }}
                className="flex items-center justify-center gap-3 relative z-10"
              >
                <div className="h-px flex-1" style={{ background: isDark ? "#3A4750" : "#D4D4D4" }} />
                <div className="flex items-center gap-2 text-[10px]"
                  style={{ color: isDark ? "#A0B0BA" : "#3A4750" }}>
                  <motion.span
                    className="w-1.5 h-1.5 rounded-full inline-block bg-[#f5c518]"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                  />
                  Processing claims...
                </div>
                <div className="h-px flex-1" style={{ background: isDark ? "#3A4750" : "#D4D4D4" }} />
              </motion.div>

              {/* Model tags */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 1.0 }}
                className="flex items-center justify-center gap-2 mt-4 relative z-10"
              >
                {["Onshore Expertise", "Offshore Efficiency"].map((label, idx) => (
                  <span key={label}
                    className={idx === 1 ? "" : ""}
                    style={{
                      display: "inline-block",
                      padding: "4px 10px",
                      borderRadius: 6,
                      background: isDark ? "#3A4750" : "#303841",
                      border: `1px solid ${isDark ? "#3A4750" : "#3A4750"}`,
                      fontSize: 9,
                      color: isDark ? "#A0B0BA" : "rgba(255,255,255,0.8)",
                      textTransform: "uppercase" as const,
                      letterSpacing: "0.12em",
                      fontWeight: 600,
                    }}
                  >
                    {label}
                  </span>
                )).flatMap((el, i, arr) =>
                  i < arr.length - 1
                    ? [el, <span key={`plus-${i}`} style={{ color: isDark ? "#667880" : "#3A4750", fontSize: 14, fontWeight: 700 }}>+</span>]
                    : [el]
                )}
              </motion.div>
            </div>

            <FlowColumn delays={[0.3, 1.0, 1.7]} isDark={isDark} />

            {/* ── RIGHT: Protected outcomes ── */}
            <div
              className="lg:w-56 flex-shrink-0 p-5 border-t lg:border-t-0"
              style={{ borderColor: isDark ? "#3A4750" : "#D4D4D4" }}
            >
              <p className="text-[9px] uppercase tracking-[0.18em] font-bold mb-4 flex items-center gap-1.5"
                style={{ color: isDark ? "#8EA0AA" : "#3A4750" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-[#f5c518] animate-pulse" />
                Protected Revenue
              </p>
              <div className="flex flex-col gap-2.5">
                {outcomes.map((o, i) => (
                  <motion.div
                    key={o.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                    className="p-3 rounded-xl transition-colors duration-200 cursor-default"
                    style={{
                      background: isDark ? "#3A4750" : "#ffffff",
                      border: isDark ? "1px solid #3A4750" : "1px solid #D4D4D4",
                    }}
                    whileHover={{
                      borderColor: isDark ? "rgba(245,197,24,0.3)" : "#FFC717",
                      transition: { duration: 0.2 },
                    }}
                  >
                    <div className="text-xl font-black leading-none mb-0.5 tabular-nums text-[#f5c518]">
                      {o.value}
                    </div>
                    <p className="text-[10px]"
                      style={{ color: isDark ? "#8EA0AA" : "#3A4750" }}>
                      {o.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Bottom status bar ── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 1.1 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3 border-t"
            style={{
              borderColor: isDark ? "#3A4750" : "#D4D4D4",
              background: isDark ? "#303841" : "#F4F4F4",
            }}
          >
            <span className="flex items-center gap-1.5 text-[10px]"
              style={{ color: isDark ? "#8EA0AA" : "#3A4750" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-[#f5c518] animate-pulse" />
              HIPAA Compliant
            </span>
            <span className="text-[10px]" style={{ color: isDark ? "#8EA0AA" : "#3A4750" }}>ISO 27001 Certified</span>
            <span className="text-[10px]" style={{ color: isDark ? "#8EA0AA" : "#3A4750" }}>200+ Organizations</span>
            <span className="text-[10px]" style={{ color: isDark ? "#8EA0AA" : "#3A4750" }}>Since 2004</span>
            <div className="ml-auto flex items-center gap-1.5">
              <motion.span
                className="w-1.5 h-1.5 rounded-full bg-[#f5c518] inline-block"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <span className="text-[10px]" style={{ color: isDark ? "rgba(245,197,24,0.8)" : "#FFC717" }}>
                System Active
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
