"use client";

import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import SectionBadge from "./SectionBadge";

const pillars = [
  {
    number: "01",
    title: "Services, Technology, or Both",
    description:
      "Engage us as a fully managed service, license our AI platform for your in-house team, or blend the two — whatever fits how you operate.",
  },
  {
    number: "02",
    title: "Onshore, Offshore, or Blended",
    description:
      "US-based oversight and compliance leadership paired with 24/7 offshore delivery — choose the mix that fits your cost, control, and turnaround needs.",
  },
  {
    number: "03",
    title: "AI-Augmented, Human-Led",
    description:
      "Technology that flags, prioritizes, and predicts — reviewed by certified professionals before anything touches a claim.",
  },
  {
    number: "04",
    title: "Proactive Denial Prevention",
    description:
      "We identify denial patterns before submission, not after. Pre-claim scrubbing catches 95%+ of avoidable rejections.",
  },
];

const features = [
  "HIPAA & ISO 27001 compliant infrastructure",
  "Dedicated account manager for every client",
  "Real-time RCM analytics and KPI dashboard",
  "Customizable workflows per practice type",
  "48-hour onboarding SLA",
  "EHR-agnostic integration",
  "24/7 support coverage",
  "Monthly performance reviews & reporting",
];

export default function WhyValerion() {
  return (
    <section className="py-16 bg-[#F5F5F5] dark:bg-[#3A4750] relative overflow-hidden">
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 20% 60%, rgba(255,183,0,0.04) 0%, transparent 65%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-start">

          {/* ── Left column ── */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <SectionBadge variant="eyebrow" code="07" className="mb-5">Why Valerion</SectionBadge>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-none text-[#0f0f0f] dark:text-white mb-6">
                Local Expertise Meets
                <br />
                <span className="text-[#FFB700]">Global Efficiency.</span>
              </h2>
              <p className="text-[#0f0f0f]/60 dark:text-[#A0B0BA] text-lg mb-12 leading-relaxed">
                You shouldn&apos;t have to hand over your entire revenue cycle to get
                results. Run it as a fully managed service, license our technology for
                your own team, or blend both — delivered onshore, offshore, or fully
                blended to fit your cost and control.
              </p>
            </motion.div>

            {/* Pillars */}
            <div className="flex flex-col gap-8">
              {pillars.map((p, i) => (
                <motion.div
                  key={p.number}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                  className="flex gap-5 group"
                >
                  <div className="shrink-0 text-2xl font-bold text-[#FFB700] dark:text-[#556070] w-8 group-hover:text-[#FFB700] dark:group-hover:text-[#FFB700] transition-colors duration-300">
                    {p.number}
                  </div>
                  <div>
                    <h3 className="text-[#0f0f0f] dark:text-white font-bold mb-1.5 group-hover:text-[#0f0f0f] transition-colors duration-300">
                      {p.title}
                    </h3>
                    <p className="text-[#0f0f0f]/60 dark:text-[#8EA0AA] text-sm leading-relaxed">
                      {p.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── Right column ── */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:pt-16"
          >
            <div className="relative bg-[#EEEEEE] dark:bg-[#303841] border border-[#D4D4D4] dark:border-[#445060] rounded-2xl p-8 overflow-hidden shadow-md dark:shadow-none">
              {/* Top shimmer */}
              <div
                className="absolute inset-x-0 top-0 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,183,0,0.5) 50%, transparent)",
                }}
              />

              <div className="text-xs font-semibold text-[#0f0f0f]/60 dark:text-[#7A8E98] uppercase tracking-widest mb-6">
                Everything included
              </div>

              <div className="grid grid-cols-1 gap-3">
                {features.map((f, i) => (
                  <motion.div
                    key={f}
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-center gap-3 group"
                  >
                    <CheckCircle
                      size={15}
                      className="text-[#3FB984] shrink-0 group-hover:scale-110 transition-transform duration-200"
                    />
                    <span className="text-sm text-[#0f0f0f]/60 dark:text-[#B0BFC8] group-hover:text-[#0f0f0f] dark:group-hover:text-[#aaa] transition-colors duration-200">
                      {f}
                    </span>
                  </motion.div>
                ))}
              </div>

              <div className="my-7 border-t border-[#D4D4D4] dark:border-[#445060]" />

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.65 }}
                className="flex items-center gap-4"
              >
                <div className="flex -space-x-2">
                  {["JD", "SR", "KM", "TL"].map((init) => (
                    <div
                      key={init}
                      className="w-9 h-9 rounded-full bg-[#303841]/[0.06] dark:bg-white/[0.08] border-2 border-white dark:border-[#303841] flex items-center justify-center text-[11px] font-bold text-[#0f0f0f]/60 dark:text-[#B0BFC8]"
                    >
                      {init}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="text-sm text-[#0f0f0f] dark:text-white font-semibold">200+ organizations trust us</div>
                  <div className="text-xs text-[#0f0f0f]/60 dark:text-[#7A8E98]">No long-term contract required</div>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
