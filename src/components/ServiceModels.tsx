"use client";

import { motion } from "framer-motion";
import { Building2, Stethoscope, Check } from "lucide-react";
import SectionBadge from "./SectionBadge";

/* ── Coding scope: facility vs professional fee ── */
const codingScopes = [
  {
    icon: Building2,
    title: "Hospital / Facility Coding",
    blurb: "Coding the facility's side of the encounter — inpatient and outpatient — to protect facility reimbursement and revenue integrity.",
    points: [
      "Inpatient DRG & outpatient APC assignment",
      "ICD-10-CM / PCS, CPT & HCPCS",
      "ED, observation, ancillary & SDS settings",
      "Revenue integrity & charge reconciliation",
    ],
  },
  {
    icon: Stethoscope,
    title: "Professional Fee Coding",
    blurb: "Coding the provider's side of care — physician and specialty pro-fee — for accurate, compliant clinician reimbursement.",
    points: [
      "E/M leveling & physician CPT coding",
      "Surgical, procedural & diagnostic coding",
      "30+ specialties & multi-provider groups",
      "Modifier accuracy & medical-necessity checks",
    ],
  },
];

export default function ServiceModels() {
  return (
    <section className="py-16 bg-[#F5F5F5] dark:bg-[#3A4750] relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 50% at 70% 30%, rgba(255,183,0,0.035) 0%, transparent 65%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <SectionBadge variant="eyebrow" code="03" className="mb-4">Coding Coverage</SectionBadge>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-none text-[#0f0f0f] dark:text-white mb-3">
            Both Sides
            <br />
            <span className="text-[#FFB700]">of the Chart.</span>
          </h2>
          <p className="text-[#0f0f0f]/60 dark:text-[#A0B0BA] text-base leading-relaxed">
            We code both the facility and the professional fee — accurately,
            compliantly, and in one place.
          </p>
        </motion.div>

        {/* Facility vs Pro-Fee */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {codingScopes.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group p-7 rounded-2xl border border-[#D4D4D4] dark:border-[#445060]
                           bg-white dark:bg-[#303841] shadow-sm dark:shadow-none
                           hover:border-[#FFB700]/40 hover:shadow-lg dark:hover:shadow-none transition-all duration-300"
              >
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#303841]/[0.05] dark:bg-white/[0.06] border border-[#303841]/10 dark:border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#FFB700]/12 group-hover:border-[#FFB700]/30 transition-colors duration-300">
                    <Icon size={21} className="text-[#0f0f0f]/60 dark:text-[#8EA0AA] group-hover:text-[#FFB700] transition-colors duration-300" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0f0f0f] dark:text-white leading-tight">
                    {s.title}
                  </h3>
                </div>
                <p className="text-sm text-[#0f0f0f]/60 dark:text-[#8EA0AA] leading-relaxed mb-5">
                  {s.blurb}
                </p>
                <div className="grid sm:grid-cols-2 gap-x-4 gap-y-2.5">
                  {s.points.map((pt) => (
                    <div key={pt} className="flex items-start gap-2">
                      <Check size={13} strokeWidth={3} className="text-[#3FB984] shrink-0 mt-0.5" />
                      <span className="text-[12.5px] text-[#0f0f0f]/60 dark:text-[#B0BFC8] leading-snug">{pt}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
