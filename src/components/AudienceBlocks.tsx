"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, Users, Stethoscope, MapPin } from "lucide-react";
import SectionBadge from "./SectionBadge";

const DURATION = 5000;

const audiences = [
  {
    icon: Building2,
    index: "01",
    short: "Hospitals & Systems",
    type: "Hospitals & Health Systems",
    challenge:
      "Managing high-volume coding, billing, and compliance demands across departments strains internal teams and exposes revenue gaps.",
    value:
      "Valerion Health acts as a seamless extension of your operations — delivering scalable coding, auditing, and RCM support so your clinical and administrative teams can focus on care.",
  },
  {
    icon: Users,
    index: "02",
    short: "Physician Groups",
    type: "Physician Groups & Multi-Specialty Practices",
    challenge:
      "Denial rates, under-coded claims, and manual billing workflows are quietly eroding revenue while adding burden to your staff.",
    value:
      "From pre-collections to denial management and contract negotiations, we streamline every billing touchpoint — reducing administrative overhead and improving reimbursement outcomes.",
  },
  {
    icon: Stethoscope,
    index: "03",
    short: "Independent Clinics",
    type: "Independent Clinics & Provider Offices",
    challenge:
      "Limited internal resources make it difficult to keep pace with evolving coding requirements, compliance updates, and payer changes.",
    value:
      "Our tailored, easy-to-adopt solutions give smaller practices access to enterprise-grade expertise — without the cost of building an in-house team.",
  },
  {
    icon: MapPin,
    index: "04",
    short: "Rural & Critical Access",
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
            "radial-gradient(ellipse 60% 70% at 70% 50%, rgba(255,183,0,0.04) 0%, transparent 65%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header — centered */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <SectionBadge variant="eyebrow" code="02" className="mb-4">Trusted Across the Healthcare Continuum</SectionBadge>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-none text-[#0f0f0f] dark:text-white mb-3" style={{fontFamily: "var(--font-helvatica-neue)"}}>
            Built for the Complexity
            <br />
            <span className="text-[#FFB700]" style={{fontFamily: "var(--font-helvatica-neue)"}}>of Your Organization</span>
          </h2>
          <p className="text-[#0f0f0f]/60 dark:text-[#A0B0BA] text-base leading-relaxed" style={{fontFamily: "var(--font-jost)"}}>
            Whether you run a health system or a single-provider practice, our
            solutions are designed for the specific pressures you face.
          </p>
        </motion.div>

        {/* Tabs directly under the headline, detail panel below */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Horizontal tabs */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1 mb-5 lg:justify-center">
            {audiences.map((a, i) => {
              const RowIcon = a.icon;
              const isActive = active === i;
              return (
                <button
                  key={i}
                  onClick={() => handleClick(i)}
                  aria-pressed={isActive}
                  className={`relative flex items-center gap-2.5 px-4 py-2.5 rounded-xl border whitespace-nowrap flex-shrink-0 cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB700]/60 ${
                    isActive
                      ? "bg-white dark:bg-[#3A4750] border-[#FFB700]/50"
                      : "bg-[#F7F7F7] dark:bg-white/[0.02] border-[#E4E4E4] dark:border-[#445060]"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                      isActive ? "bg-[#FFB700]/15 border border-[#FFB700]/40" : "bg-[#f0f0f0] dark:bg-[#445060]"
                    }`}
                  >
                    <RowIcon size={15} className={isActive ? "text-[#FFB700]" : "text-[#0f0f0f]/60 dark:text-[#7A8E98]"} />
                  </div>
                  <div className="text-left">
                    <div className={`text-[9px] font-bold uppercase tracking-widest ${isActive ? "text-[#FFB700]" : "text-[#0f0f0f]/60 dark:text-[#667880]"}`}>
                      {a.index}
                    </div>
                    <div className={`text-[13px] font-semibold leading-tight ${isActive ? "text-[#0f0f0f] dark:text-white" : "text-[#0f0f0f]/60 dark:text-[#8EA0AA]"}`}
                    style={{fontFamily: "var(--font-helvatica-neue)"}}
                    >
                      {a.short}
                    </div>
                  </div>
                  {isActive && (
                    <span className="absolute left-3 right-3 bottom-1 h-[2px] rounded-full overflow-hidden bg-[#CCCCCC] dark:bg-[#445060]">
                      <span className="block h-full bg-[#FFB700] rounded-full" style={{ width: `${progress}%` }} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Detail panel below the tabs */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="relative p-7 sm:p-8 rounded-2xl border border-[#D4D4D4] dark:border-[#445060] bg-[#EEEEEE] dark:bg-[#3A4750] overflow-hidden shadow-sm dark:shadow-none"
            >
              {/* Top shimmer */}
              <div
                className="absolute inset-x-0 top-0 h-px"
                style={{ background: "linear-gradient(90deg, transparent, rgba(255,183,0,0.75) 50%, transparent)" }}
              />
              {/* Decorative index */}
              <div className="absolute top-4 right-6 text-[5.5rem] font-bold leading-none text-[#FFB700]/[0.07] select-none pointer-events-none">
                {current.index}
              </div>

              {/* Icon + title */}
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="w-12 h-12 rounded-xl bg-[#FFB700]/15 border border-[#FFB700]/35 flex items-center justify-center flex-shrink-0">
                  <Icon size={20} className="text-[#FFB700]" />
                </div>
                <h3 className="text-lg font-bold text-[#0f0f0f] dark:text-white leading-snug">
                  {current.type}
                </h3>
              </div>

              {/* Challenge + Value side by side */}
              <div className="grid md:grid-cols-2 gap-6 md:gap-8 relative z-10">
                <div>
                  <div className="flex items-center gap-2 mb-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#9ca3af] dark:bg-[#555]" />
                    <span className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#0f0f0f]/60 dark:text-[#7A8E98]">
                      Your Challenge
                    </span>
                  </div>
                  <p className="text-sm text-[#0f0f0f]/60 dark:text-[#B0BFC8] leading-relaxed">
                    {current.challenge}
                  </p>
                </div>
                <div className="md:border-l-2 md:border-[#FFB700]/35 md:pl-6">
                  <div className="flex items-center gap-2 mb-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFB700]/80" />
                    <span className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#0f0f0f] dark:text-[#FFB700]/80">
                      Our Value
                    </span>
                  </div>
                  <p className="text-sm text-[#0f0f0f] dark:text-[#C8D2D8] leading-relaxed">
                    {current.value}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
