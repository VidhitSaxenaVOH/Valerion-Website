"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, Users, Stethoscope, MapPin } from "lucide-react";

const DURATION = 5000;

const audiences = [
  {
    icon: Building2,
    index: "01",
    type: "Hospitals & Health Systems",
    challenge:
      "Managing high-volume coding, billing, and compliance demands across departments strains internal teams and exposes revenue gaps.",
    value:
      "Valerion Health acts as a seamless extension of your operations — delivering scalable coding, auditing, and RCM support so your clinical and administrative teams can focus on care.",
  },
  {
    icon: Users,
    index: "02",
    type: "Physician Groups & Multi-Specialty Practices",
    challenge:
      "Denial rates, under-coded claims, and manual billing workflows are quietly eroding revenue while adding burden to your staff.",
    value:
      "From pre-collections to denial management and contract negotiations, we streamline every billing touchpoint — reducing administrative overhead and improving reimbursement outcomes.",
  },
  {
    icon: Stethoscope,
    index: "03",
    type: "Independent Clinics & Provider Offices",
    challenge:
      "Limited internal resources make it difficult to keep pace with evolving coding requirements, compliance updates, and payer changes.",
    value:
      "Our tailored, easy-to-adopt solutions give smaller practices access to enterprise-grade expertise — without the cost of building an in-house team.",
  },
  {
    icon: MapPin,
    index: "04",
    type: "Critical Access & Rural Health Organizations",
    challenge:
      "Staffing shortages, geographic constraints, and thin margins make operational efficiency and revenue accuracy non-negotiable.",
    value:
      "We provide reliable onshore and offshore support models specifically suited to organizations where every dollar and every hour matters.",
  },
];

export default function AudienceBlocks() {
  const [active, setActive]       = useState(0);
  const [progress, setProgress]   = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hoveredRef  = useRef(false);

  const startTimers = (_index: number) => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (progressRef.current) clearInterval(progressRef.current);
    setProgress(0);

    const step = 50;
    const inc = (step / DURATION) * 100;
    progressRef.current = setInterval(() => {
      if (hoveredRef.current) return;
      setProgress((p) => Math.min(p + inc, 100));
    }, step);

    intervalRef.current = setInterval(() => {
      if (hoveredRef.current) return;
      setActive((prev) => {
        const next = (prev + 1) % audiences.length;
        startTimers(next);
        return next;
      });
    }, DURATION);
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

  const handleClick = (i: number) => { setActive(i); startTimers(i); };

  const current = audiences[active];
  const Icon = current.icon;

  return (
    <section className="py-12 bg-white dark:bg-[#303841] relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 70% 50%, rgba(245,197,24,0.04) 0%, transparent 65%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FFC717]/10 border border-[#FFC717]/20 rounded-full text-xs text-[#303841] dark:text-[#FFC717] mb-4">
            Trusted Across the Healthcare Continuum
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-[#303841] dark:text-white leading-tight mb-3">
            Built for the Complexity
            <br />
            <span className="text-[#f5c518]">of Your Organization</span>
          </h2>
          <p className="text-[#3A4750] dark:text-[#A0B0BA] text-base leading-relaxed max-w-xl">
            Whether you run a health system or a single-provider practice, our
            solutions are designed for the specific pressures you face.
          </p>
        </motion.div>

        {/* 2-column layout */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="grid lg:grid-cols-[5fr_7fr] gap-6 items-start"
        >
          {/* ── Left: audience selector ── */}
          <div className="flex flex-col">
            {audiences.map((a, i) => {
              const RowIcon = a.icon;
              const isActive = active === i;
              const isPast = i < active;
              return (
                <button
                  key={i}
                  onClick={() => handleClick(i)}
                  className="text-left group focus:outline-none"
                >
                  {/* Progress bar */}
                  <div className="relative h-px bg-[#CCCCCC] dark:bg-[#3A4750] mb-3.5 overflow-hidden rounded-full">
                    {isActive && (
                      <motion.div
                        className="absolute inset-y-0 left-0 bg-[#f5c518] rounded-full"
                        style={{ width: `${progress}%` }}
                      />
                    )}
                    {isPast && (
                      <div className="absolute inset-0 bg-[#f5c518]/35 rounded-full" />
                    )}
                  </div>

                  {/* Row */}
                  <div
                    className={`flex items-center gap-3 pb-5 transition-all duration-300 ${
                      isActive
                        ? "opacity-100"
                        : "opacity-35 group-hover:opacity-55"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                        isActive
                          ? "bg-[#FFC717]/15 border border-[#FFC717]/40"
                          : "bg-[#f0f0f0] dark:bg-[#445060] border border-[#e4e4e7] dark:border-[#445060]"
                      }`}
                    >
                      <RowIcon
                        size={16}
                        className={
                          isActive ? "text-[#f5c518]" : "text-[#607882] dark:text-[#7A8E98]"
                        }
                      />
                    </div>
                    <div>
                      <div
                        className={`text-[9px] font-bold uppercase tracking-widest mb-0.5 transition-colors duration-300 ${
                          isActive ? "text-[#f5c518]" : "text-[#607882] dark:text-[#667880]"
                        }`}
                      >
                        {a.index}
                      </div>
                      <div
                        className={`text-sm font-semibold leading-tight transition-colors duration-300 ${
                          isActive ? "text-[#303841] dark:text-white" : "text-[#3A4750] dark:text-[#8EA0AA]"
                        }`}
                      >
                        {a.type}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* ── Right: animated content panel ── */}
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 20, y: 4 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, x: -20, y: -4 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="relative p-8 rounded-2xl border border-[#D4D4D4] dark:border-[#445060] bg-[#EEEEEE] dark:bg-[#3A4750] overflow-hidden shadow-sm dark:shadow-none"
            >
              {/* Top shimmer */}
              <div
                className="absolute inset-x-0 top-0 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(245,197,24,0.75) 50%, transparent)",
                }}
              />

              {/* Bottom glow */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse 80% 50% at 50% 110%, rgba(245,197,24,0.06) 0%, transparent 70%)",
                }}
              />

              {/* Decorative index */}
              <div className="absolute top-4 right-6 text-[5.5rem] font-black leading-none text-[#f5c518]/[0.07] select-none pointer-events-none">
                {current.index}
              </div>

              {/* Icon + title */}
              <div className="flex items-center gap-4 mb-7 relative z-10">
                <div className="w-12 h-12 rounded-xl bg-[#f5c518]/15 border border-[#f5c518]/35 flex items-center justify-center flex-shrink-0">
                  <Icon size={20} className="text-[#f5c518]" />
                </div>
                <h3 className="text-lg font-bold text-[#303841] dark:text-white leading-snug">
                  {current.type}
                </h3>
              </div>

              {/* Challenge */}
              <div className="mb-5 relative z-10">
                <div className="flex items-center gap-2 mb-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9ca3af] dark:bg-[#555]" />
                  <span className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#3A4750] dark:text-[#7A8E98]">
                    Your Challenge
                  </span>
                </div>
                <p className="text-sm text-[#3A4750] dark:text-[#B0BFC8] leading-relaxed pl-3.5">
                  {current.challenge}
                </p>
              </div>

              {/* Divider */}
              <div className="h-px bg-[#CCCCCC] dark:bg-[#445060] mb-5 relative z-10" />

              {/* Value */}
              <div className="border-l-2 border-[#f5c518]/35 pl-4 relative z-10">
                <div className="flex items-center gap-2 mb-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#f5c518]/80" />
                  <span className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#303841] dark:text-[#FFC717]/80">
                    Our Value
                  </span>
                </div>
                <p className="text-sm text-[#303841] dark:text-[#C8D2D8] leading-relaxed">
                  {current.value}
                </p>
              </div>

              {/* Dot nav */}
              <div className="flex items-center gap-1.5 mt-7 relative z-10">
                {audiences.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => handleClick(i)}
                    className={`rounded-full transition-all duration-300 ${
                      active === i
                        ? "w-5 h-1.5 bg-[#FFC717]"
                        : "w-1.5 h-1.5 bg-[#d4d4d8] dark:bg-[#445060] hover:bg-[#9ca3af] dark:hover:bg-[#556070]"
                    }`}
                  />
                ))}
                {isHovered && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="ml-2 text-[9px] text-[#3A4750] dark:text-[#FFC717]/50 uppercase tracking-widest"
                  >
                    paused
                  </motion.span>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
