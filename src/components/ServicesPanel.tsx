"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ArrowDown } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const operationalAreas = ["Revenue Cycle", "Coding", "Compliance", "Documentation"];

const services = [
  "Revenue Cycle Management",
  "Clinical Documentation Improvement",
  "Medical Coding & Auditing",
  "Risk Adjustment & HCC Coding",
  "Electronic Data Management",
  "Denial Prevention",
];

const clients = [
  "Critical Access & Rural Health",
  "Provider Offices",
  "Clinics",
  "Small to Large Healthcare Systems",
];

const statements = [
  { line1: "Precision in Operations.", line2: "Confidence in Revenue." },
  { line1: "Cleaner Claims.", line2: "Stronger Returns." },
  { line1: "Denials Prevented.", line2: "Revenue Protected." },
  { line1: "Prevent Denials.", line2: "Protect Revenue." },
];

function Connector({ delay = 0, vertical = false }: { delay?: number; vertical?: boolean }) {
  if (vertical) {
    return (
      <div className="lg:hidden flex justify-center py-3">
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut", delay }}
        >
          <ArrowDown size={18} className="text-[#FFC717]" />
        </motion.div>
      </div>
    );
  }
  return (
    <div className="hidden lg:flex items-center justify-center w-14 flex-shrink-0 relative">
      <div className="absolute inset-x-0 top-1/2 h-px bg-[#D4D4D4] dark:bg-[#445060]" />
      <motion.div
        animate={{ x: [0, 6, 0] }}
        transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut", delay }}
        className="relative z-10"
      >
        <ChevronRight size={18} className="text-[#FFC717]" />
      </motion.div>
    </div>
  );
}

export default function ServicesPanel() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [statIdx, setStatIdx] = useState(0);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    const id = setInterval(() => setStatIdx((i) => (i + 1) % statements.length), 3400);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="py-14 bg-[#EEEEEE] dark:bg-[#3A4750] relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(255,199,23,0.05) 0%, transparent 65%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FFC717]/10 border border-[#FFC717]/20 rounded-full text-xs text-[#303841] dark:text-[#FFC717]">
            Solutions &amp; Services
          </div>
        </motion.div>

        {/* ── 3-panel layout ── */}
        <div className="flex flex-col lg:flex-row items-stretch gap-3 lg:gap-0">

          {/* LEFT PANEL */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:w-[25%] bg-white dark:bg-[#303841] rounded-2xl p-7 border border-[#D4D4D4] dark:border-[#445060] shadow-sm dark:shadow-none flex flex-col"
          >
            <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#607882] dark:text-[#A0B0BA] mb-5">
              Your Healthcare Operations
            </div>

            <div className="flex flex-col gap-2.5 mb-6">
              {operationalAreas.map((area, i) => (
                <motion.div
                  key={area}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="text-2xl font-black text-[#303841] dark:text-[#EEEEEE] leading-tight"
                >
                  {area}.
                </motion.div>
              ))}
            </div>

            <p className="text-[13px] text-[#3A4750] dark:text-[#A0B0BA] leading-relaxed mt-auto">
              Complex healthcare operations demand specialized expertise — not generalist solutions.
            </p>
          </motion.div>

          {/* Connector: left → center */}
          <Connector delay={0} />
          <Connector delay={0} vertical />

          {/* CENTER PANEL — Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:flex-1 flex flex-col lg:px-5"
          >
            <div className="flex flex-col gap-2">
              {services.map((s, i) => (
                <motion.div
                  key={s}
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.18 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  onHoverStart={() => setHovered(i)}
                  onHoverEnd={() => setHovered(null)}
                  className="flex items-center gap-3 px-5 py-3.5 rounded-xl cursor-default"
                  style={{
                    background:
                      hovered === i
                        ? "#FFC717"
                        : isDark
                        ? "rgba(68,80,96,0.6)"
                        : "rgba(255,255,255,0.9)",
                    border:
                      hovered === i
                        ? "1px solid #FFC717"
                        : isDark
                        ? "1px solid rgba(74,87,96,0.7)"
                        : "1px solid rgba(212,212,212,0.8)",
                    transition: "background 0.18s ease, border-color 0.18s ease",
                  }}
                >
                  <motion.span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ background: hovered === i ? "#303841" : "#FFC717" }}
                    animate={{ scale: hovered === i ? 1.35 : 1 }}
                    transition={{ duration: 0.18 }}
                  />
                  <span
                    className="text-sm font-semibold leading-tight flex-1"
                    style={{
                      color: hovered === i ? "#303841" : isDark ? "#EEEEEE" : "#303841",
                      transition: "color 0.18s ease",
                    }}
                  >
                    {s}
                  </span>
                  <motion.div
                    animate={{ x: hovered === i ? 0 : -5, opacity: hovered === i ? 1 : 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <ChevronRight size={13} style={{ color: "#303841" }} />
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Connector: center → right */}
          <Connector delay={0.65} />
          <Connector delay={0.65} vertical />

          {/* RIGHT PANEL */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:w-[25%] bg-[#303841] rounded-2xl p-7 flex flex-col"
            style={{ border: "1px solid #3A4750" }}
          >
            <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#FFC717]/65 mb-5">
              You
            </div>

            <div className="flex flex-col gap-3.5 flex-1">
              {clients.map((c, i) => (
                <motion.div
                  key={c}
                  initial={{ opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-start gap-3 group cursor-default"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFC717]/45 group-hover:bg-[#FFC717] transition-colors flex-shrink-0 mt-1.5" />
                  <span className="text-sm font-semibold text-[#EEEEEE] group-hover:text-white transition-colors leading-snug">
                    {c}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 flex items-center gap-2.5">
              <div className="w-6 h-6 bg-[#FFC717] rounded-sm flex items-center justify-center flex-shrink-0">
                <span className="text-black font-black text-xs">V</span>
              </div>
              <span className="text-[11px] text-[#EEEEEE]/55 font-medium">Valerion Health Partner</span>
            </div>
          </motion.div>
        </div>

        {/* ── Rotating statement ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mt-16"
        >
          <div className="h-px w-24 mx-auto mb-8 bg-gradient-to-r from-transparent via-[#FFC717]/35 to-transparent" />

          <AnimatePresence mode="wait">
            <motion.div
              key={statIdx}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="select-none"
            >
              <p className="text-3xl md:text-4xl font-black text-[#303841] dark:text-[#EEEEEE] leading-tight">
                {statements[statIdx].line1}
              </p>
              <p className="text-3xl md:text-4xl font-black text-[#FFC717] leading-tight">
                {statements[statIdx].line2}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Dot nav */}
          <div className="flex items-center justify-center gap-2 mt-5">
            {statements.map((_, i) => (
              <button
                key={i}
                onClick={() => setStatIdx(i)}
                className={`rounded-full transition-all duration-300 ${
                  statIdx === i
                    ? "w-5 h-1.5 bg-[#FFC717]"
                    : "w-1.5 h-1.5 bg-[#D4D4D4] dark:bg-[#445060] hover:bg-[#9ca3af] dark:hover:bg-[#556070]"
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
