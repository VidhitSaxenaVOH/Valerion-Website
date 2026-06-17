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

const services = [
  { label: "Medical Coding", icon: Code2       },
  { label: "Denial Mgmt",    icon: ShieldX     },
  { label: "Eligibility",    icon: ClipboardCheck },
  { label: "CDI",            icon: FileCheck   },
  { label: "Auditing",       icon: FileSearch  },
  { label: "Analytics",      icon: BarChart3   },
];

const outcomes = [
  { value: "98%", label: "First-Pass Rate"   },
  { value: "89%",  label: "Denial Reduction"  },
  { value: "$2B+",  label: "Revenue Recovered" },
  { value: "24 hr", label: "Avg Turnaround"    },
];

/*
 * Chip styles:
 *  Dark  — even: solid #FFC717 fill + dark text   | odd: outline with yellow border + yellow text
 *  Light — even: solid #303841 fill + yellow text  | odd: solid #3A4750 fill + #EEEEEE text
 *  Both light variants use dark-palette colors so they're always visible on the #EEEEEE card.
 */
function chipStyle(index: number, isDark: boolean) {
  const isEven = index % 2 === 0;
  if (isDark) {
    return isEven
      ? { bg: "#FFC717",               border: "#FFC717",               color: "#303841" }
      : { bg: "rgba(255,199,23,0.07)", border: "rgba(255,199,23,0.45)", color: "#FFC717" };
  }
  return isEven
    ? { bg: "#303841", border: "#303841", color: "#FFC717"  }
    : { bg: "#3A4750", border: "#3A4750", color: "#EEEEEE"  };
}

/* Hover only uses scale + boxShadow — NO backgroundColor/borderColor to avoid
   background vs backgroundColor CSS shorthand conflicts with Framer Motion. */
function chipHover(isDark: boolean, isEven: boolean) {
  if (isDark) {
    return isEven
      ? { scale: 1.06, boxShadow: "0 0 22px rgba(255,199,23,0.50)", transition: { duration: 0.15 } }
      : { scale: 1.06, boxShadow: "0 0 16px rgba(255,199,23,0.22)", transition: { duration: 0.15 } };
  }
  return isEven
    ? { scale: 1.06, boxShadow: "0 6px 22px rgba(255,199,23,0.35)", transition: { duration: 0.15 } }
    : { scale: 1.06, boxShadow: "0 6px 22px rgba(48,56,65,0.35)",   transition: { duration: 0.15 } };
}

function FlowColumn({ delays = [0, 0.7, 1.4], isDark }: { delays?: number[]; isDark: boolean }) {
  return (
    <div
      className="hidden lg:flex self-stretch relative overflow-hidden flex-shrink-0"
      style={{ width: isDark ? 1 : 2, background: isDark ? "#445060" : "#C8C8C8" }}
    >
      {delays.map((d, i) => (
        <motion.div
          key={i}
          className="absolute left-0 w-full"
          style={{
            height: 88,
            background: isDark
              ? "linear-gradient(180deg,transparent,rgba(255,199,23,0.95),transparent)"
              : "linear-gradient(180deg,transparent,rgba(255,199,23,1.0),transparent)",
          }}
          animate={{ y: ["-88px", "620px"] }}
          transition={{ duration: 2.0, delay: d, repeat: Infinity, repeatDelay: 0.5, ease: "easeInOut" }}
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
    <section className="py-16 bg-[#F5F5F5] dark:bg-[#3A4750] relative overflow-hidden">
      {/* Ambient glow — both modes */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDark
            ? "radial-gradient(ellipse 65% 55% at 50% 50%, rgba(255,199,23,0.08) 0%, transparent 65%)"
            : "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(48,56,65,0.05) 0%, transparent 65%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FFC717]/10 border border-[#FFC717]/20 rounded-full text-xs text-[#303841] dark:text-[#FFC717] mb-4">
            How It Works
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-[#303841] dark:text-[#EEEEEE] leading-tight">
            The Valerion Revenue
            <br />
            <span className="text-[#FFC717]">Protection Engine</span>
          </h2>
          <p className="text-[#3A4750] dark:text-[#A0B0BA] text-base mt-4 max-w-lg mx-auto leading-relaxed">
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
            border: isDark ? "1px solid rgba(255,199,23,0.35)" : "1px solid #D4D4D4",
            boxShadow: isDark
              ? "0 0 80px rgba(255,199,23,0.10), 0 24px 64px rgba(0,0,0,0.35)"
              : "0 20px 72px rgba(48,56,65,0.22), 0 6px 24px rgba(48,56,65,0.12)",
            background: isDark ? "#3A4750" : "#EEEEEE",
          }}
        >
          {/* Top accent line */}
          <div
            className="h-[2px]"
            style={{ background: "linear-gradient(90deg,transparent,#FFC717 50%,transparent)" }}
          />

          {/* ── Browser bar ── */}
          <div
            className="flex items-center gap-3 px-4 py-3 border-b"
            style={{
              background: isDark ? "#445060" : "#303841",
              borderColor: isDark ? "#3A4750" : "#303841",
            }}
          >
            <div className="flex gap-1.5 flex-shrink-0">
              <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
            </div>
            <div
              className="flex-1 rounded px-3 py-1 text-[11px]"
              style={{ background: "rgba(0,0,0,0.28)", color: "rgba(255,255,255,0.55)" }}
            >
              platform.valerionhealth.com
            </div>
            <div className="hidden sm:flex items-center gap-5 text-[11px]">
              <span className="text-[#FFC717] border-b border-[#FFC717]/60 pb-px font-semibold">Claims</span>
              <span className="text-white/35">Analytics</span>
              <span className="text-white/35">Reports</span>
            </div>
            <div className="flex items-center gap-1.5 ml-2 flex-shrink-0">
              <motion.span
                className="w-1.5 h-1.5 rounded-full bg-[#FFC717] inline-block"
                animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              />
              <span className="text-[10px] text-[#FFC717]/80 hidden sm:inline font-medium">Live</span>
            </div>
          </div>

          {/* ── 3-column body ── */}
          <div className="flex flex-col lg:flex-row">

            {/* ── LEFT: Incoming challenges ── */}
            <div
              className="lg:w-56 flex-shrink-0 p-5 border-b lg:border-b-0 lg:border-r"
              style={{
                borderColor: isDark ? "#445060" : "#D4D4D4",
                background: isDark ? "transparent" : "rgba(48,56,65,0.03)",
              }}
            >
              <p
                className="text-[9px] uppercase tracking-[0.18em] font-bold mb-4 flex items-center gap-1.5"
                style={{ color: isDark ? "#8EA0AA" : "#3A4750" }}
              >
                <AlertCircle size={9} style={{ color: "#FFC717" }} />
                Incoming Challenges
              </p>
              <div className="flex flex-col gap-2.5">
                {problems.map((p, i) => (
                  <motion.div
                    key={p.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.15 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                    className="p-3 rounded-xl cursor-default"
                    style={{
                      background: isDark ? "#445060" : "#ffffff",
                      border: isDark ? "1px solid #4A5760" : "1px solid #C8C8C8",
                      borderLeft: isDark ? "2px solid rgba(255,199,23,0.25)" : "3px solid #D4D4D4",
                    }}
                    whileHover={{
                      x: 4,
                      borderLeftColor: "#FFC717",
                      borderColor: isDark ? "rgba(255,199,23,0.35)" : "#FFC717",
                      backgroundColor: isDark ? "#4A5A68" : "#FFFDF5",
                      transition: { duration: 0.18 },
                    }}
                  >
                    <div className="flex items-center gap-2 mb-0.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: "#FFC717" }}
                      />
                      <span
                        className="text-xs font-semibold leading-tight"
                        style={{ color: isDark ? "#EEEEEE" : "#303841" }}
                      >
                        {p.label}
                      </span>
                    </div>
                    <p className="text-[10px] pl-3.5" style={{ color: isDark ? "#7A8E98" : "#607882" }}>
                      {p.sub}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            <FlowColumn delays={[0, 0.7, 1.4]} isDark={isDark} />

            {/* ── CENTER: Valerion engine ── */}
            <div className="flex-1 p-6 relative">
              {/* Pulsing engine glow — both modes */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                animate={{ opacity: [0.4, 0.85, 0.4] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  background: isDark
                    ? "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(255,199,23,0.12) 0%, transparent 70%)"
                    : "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(48,56,65,0.06) 0%, transparent 70%)",
                }}
              />

              <p
                className="text-[9px] uppercase tracking-[0.2em] font-bold mb-5 text-center relative z-10"
                style={{ color: "#FFC717" }}
              >
                Valerion RCM Engine
              </p>

              {/* Logo badge */}
              <div className="flex justify-center mb-6 relative z-10">
                <motion.div
                  animate={{
                    boxShadow: isDark
                      ? [
                          "0 0 0px rgba(255,199,23,0)",
                          "0 0 28px rgba(255,199,23,0.45)",
                          "0 0 0px rgba(255,199,23,0)",
                        ]
                      : [
                          "0 0 0px rgba(48,56,65,0)",
                          "0 0 24px rgba(48,56,65,0.35)",
                          "0 0 0px rgba(48,56,65,0)",
                        ],
                  }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                  style={{
                    width: 60, height: 60, borderRadius: 14,
                    backgroundColor: isDark ? "rgba(255,199,23,0.18)" : "#303841",
                    border: `2px solid ${isDark ? "rgba(255,199,23,0.70)" : "#FFC717"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}
                >
                  <span className="text-2xl font-black text-[#FFC717]">V</span>
                </motion.div>
              </div>

              {/* Service chip grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-5 relative z-10">
                {services.map((s, i) => {
                  const Icon = s.icon;
                  const isEven = i % 2 === 0;
                  const chip = chipStyle(i, isDark);
                  return (
                    <motion.div
                      key={s.label}
                      initial={{ opacity: 0, scale: 0.78, y: 8 }}
                      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.3 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={chipHover(isDark, isEven)}
                      className="flex items-center gap-1.5 px-3 py-2.5 rounded-lg text-[11px] font-bold uppercase tracking-wide cursor-default"
                      style={{
                        backgroundColor: chip.bg,
                        border: `1px solid ${chip.border}`,
                        color: chip.color,
                      }}
                    >
                      <Icon size={10} />
                      {s.label}
                    </motion.div>
                  );
                })}
              </div>

              {/* Processing row */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.9 }}
                className="flex items-center justify-center gap-3 relative z-10"
              >
                <div className="h-px flex-1" style={{ background: isDark ? "#445060" : "#D4D4D4" }} />
                <div
                  className="flex items-center gap-2 text-[10px] font-medium"
                  style={{ color: isDark ? "#A0B0BA" : "#3A4750" }}
                >
                  <motion.span
                    className="w-2 h-2 rounded-full inline-block bg-[#FFC717]"
                    animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1.0, repeat: Infinity }}
                  />
                  Processing claims...
                </div>
                <div className="h-px flex-1" style={{ background: isDark ? "#445060" : "#D4D4D4" }} />
              </motion.div>

              {/* Model tags */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1.05 }}
                className="flex items-center justify-center gap-3 mt-4 relative z-10"
              >
                {(["Onshore Expertise", "Offshore Efficiency"] as const).map((label, idx) => (
                  <span
                    key={label}
                    style={{
                      display: "inline-block",
                      padding: "5px 12px",
                      borderRadius: 6,
                      background: isDark ? "#445060" : "#303841",
                      border: `1px solid ${isDark ? "#4A5A68" : "#3A4750"}`,
                      fontSize: 9,
                      color: isDark ? "#EEEEEE" : "rgba(255,255,255,0.85)",
                      textTransform: "uppercase" as const,
                      letterSpacing: "0.12em",
                      fontWeight: 600,
                    }}
                  >
                    {label}
                  </span>
                )).reduce<React.ReactNode[]>((acc, el, i) => {
                  if (i > 0) acc.push(<span key={`plus-${i}`} style={{ color: isDark ? "#FFC717" : "#FFC717", fontSize: 16, fontWeight: 700, lineHeight: 1 }}>+</span>);
                  acc.push(el);
                  return acc;
                }, [])}
              </motion.div>
            </div>

            <FlowColumn delays={[0.3, 1.0, 1.7]} isDark={isDark} />

            {/* ── RIGHT: Protected outcomes ── */}
            <div
              className="lg:w-56 flex-shrink-0 p-5 border-t lg:border-t-0 lg:border-l"
              style={{
                borderColor: isDark ? "#445060" : "#D4D4D4",
                background: isDark ? "transparent" : "rgba(48,56,65,0.03)",
              }}
            >
              <p
                className="text-[9px] uppercase tracking-[0.18em] font-bold mb-4 flex items-center gap-1.5"
                style={{ color: isDark ? "#8EA0AA" : "#3A4750" }}
              >
                <motion.span
                  className="w-1.5 h-1.5 rounded-full bg-[#FFC717] inline-block"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                />
                Protected Revenue
              </p>
              <div className="flex flex-col gap-2.5">
                {outcomes.map((o, i) => (
                  <motion.div
                    key={o.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                    className="p-3 rounded-xl cursor-default"
                    style={{
                      background: isDark ? "#445060" : "#ffffff",
                      border: isDark ? "1px solid #4A5760" : "1px solid #C8C8C8",
                    }}
                    whileHover={{
                      scale: 1.04,
                      borderColor: "#FFC717",
                      boxShadow: isDark
                        ? "0 0 18px rgba(255,199,23,0.25)"
                        : "0 6px 20px rgba(255,199,23,0.30)",
                      transition: { duration: 0.18 },
                    }}
                  >
                    <motion.div
                      className="text-2xl font-black leading-none mb-0.5 tabular-nums text-[#FFC717]"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.15 }}
                    >
                      {o.value}
                    </motion.div>
                    <p className="text-[10px]" style={{ color: isDark ? "#8EA0AA" : "#607882" }}>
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
              borderColor: isDark ? "#445060" : "#D4D4D4",
              background: isDark ? "#303841" : "#F0F0F0",
            }}
          >
            <span className="flex items-center gap-1.5 text-[10px]" style={{ color: isDark ? "#A0B0BA" : "#3A4750" }}>
              <motion.span
                className="w-1.5 h-1.5 rounded-full bg-[#FFC717] inline-block"
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ duration: 1.6, repeat: Infinity }}
              />
              HIPAA Compliant
            </span>
            <span className="text-[10px]" style={{ color: isDark ? "#A0B0BA" : "#3A4750" }}>ISO 27001 Certified</span>
            <span className="text-[10px]" style={{ color: isDark ? "#A0B0BA" : "#3A4750" }}>200+ Organizations</span>
            <span className="text-[10px]" style={{ color: isDark ? "#A0B0BA" : "#3A4750" }}>Since 2004</span>
            <div className="ml-auto flex items-center gap-1.5">
              <motion.span
                className="w-1.5 h-1.5 rounded-full bg-[#FFC717] inline-block"
                animate={{ opacity: [1, 0.3, 1], scale: [1, 1.3, 1] }}
                transition={{ duration: 1.4, repeat: Infinity }}
              />
              <span className="text-[10px] font-semibold" style={{ color: "#FFC717" }}>
                System Active
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
