"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Cpu, Layers, ArrowRight, ChevronDown, Check } from "lucide-react";
import Link from "next/link";
import SectionBadge from "./SectionBadge";
import Solutions from "./Solutions";
import AITechnology from "./AITechnology";

/* ── Delivery models — each expands an inline detail panel on tap ── */
const deliveryModels = [
  {
    icon: Users,
    name: "Services-Only",
    tag: "Done for you",
    blurb: "Our certified teams run your coding, billing, and RCM end-to-end as a seamless extension of your staff.",
    intro: "We run your revenue cycle end-to-end, as a seamless extension of your team.",
    points: [
      "Certified coders, billers & auditors on your account",
      "Coding, billing, denials, A/R follow-up & posting",
      "US-based oversight with 24/7 offshore delivery",
      "Scale capacity up or down without hiring",
    ],
    highlight: false,
  },
  {
    icon: Cpu,
    name: "Technology-Only",
    tag: "Powered by you",
    blurb: "License our AI scrubbing, coding-assist, and analytics platform and run it with your own in-house team.",
    intro: "License our platform and run it with your own in-house team.",
    points: [
      "AI claim scrubbing before every submission",
      "AI clinical extraction & coding assistance",
      "Real-time RCM analytics & KPI dashboards",
      "Plugs into your existing EHR — no rip-and-replace",
    ],
    highlight: false,
  },
  {
    icon: Layers,
    name: "Hybrid Services + Technology",
    tag: "Best of both",
    blurb: "Blend expert teams with our platform — delivered onshore, offshore, or fully blended to fit your cost and control needs.",
    intro: "Blend our experts with our platform — tuned to your cost and control.",
    points: [
      "Our AI does the heavy lifting; our coders sign off",
      "Choose onshore, offshore, or fully blended teams",
      "Shift the mix as your volume and needs change",
      "Where most organizations get the best ROI",
    ],
    highlight: true,
  },
];

export default function EngagementModels() {
  const [active, setActive] = useState<number | null>(null);
  const toggle = (i: number) => setActive((cur) => (cur === i ? null : i));

  const current = active !== null ? deliveryModels[active] : null;
  const CurrentIcon = current?.icon;

  return (
    <section className="py-16 bg-[#FFB700] dark:bg-[#303841] relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 50% at 30% 40%, rgba(255,183,0,0.035) 0%, transparent 65%)" }}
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
          <SectionBadge variant="eyebrow" code="04" className="mb-4">Flexible Delivery</SectionBadge>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-none text-[#0f0f0f] dark:text-white leading-tight mb-3">
            Three Ways
            
            <span className="text-[#0f0f0f]"> to Engage.</span>
          </h2>
          <p className="text-[#0f0f0f]/60 dark:text-[#A0B0BA] text-base leading-relaxed">
            Run it, power it, or blend both — tap a model to see how it works.
          </p>
        </motion.div>

        {/* Delivery model cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {deliveryModels.map((m, i) => {
            const Icon = m.icon;
            const isActive = active === i;
            return (
              <motion.button
                key={m.name}
                type="button"
                onClick={() => toggle(i)}
                aria-expanded={isActive}
                aria-label={`${m.name} — see how it works`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex flex-col text-left p-6 rounded-2xl cursor-pointer transition-transform duration-300 hover:-translate-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB700]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#303841]"
              >
                {/* layered styling via classes for theme-awareness */}
                <div
                  className={`absolute inset-0 rounded-2xl border transition-all duration-300 ${
                    m.highlight
                      ? "border-[#FFB700]/55 bg-[#FFFCF2] dark:bg-[#FFB700]/[0.06] group-hover:border-[#FFB700]"
                      : isActive
                        ? "border-[#FFB700]/70 bg-[#F7F7F7] dark:bg-[#3A4750]"
                        : "border-[#D4D4D4] dark:border-[#445060] bg-[#F7F7F7] dark:bg-[#3A4750] group-hover:border-[#FFB700]/60 group-hover:shadow-xl dark:group-hover:shadow-none"
                  }`}
                  style={
                    m.highlight
                      ? { boxShadow: "0 12px 40px rgba(255,183,0,0.12)" }
                      : isActive
                        ? { boxShadow: "0 0 0 1px rgba(255,183,0,0.4)" }
                        : undefined
                  }
                />

                <div className="relative z-10 flex flex-col h-full">
                  {m.highlight && (
                    <div className="absolute -top-3 right-0">
                      <span className="text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#FFB700] text-[#0f0f0f]">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                        m.highlight
                          ? "bg-[#FFB700] text-[#0f0f0f]"
                          : isActive
                            ? "bg-[#FFB700]/12 border border-[#FFB700]/30 text-[#FFB700]"
                            : "bg-[#303841]/[0.05] dark:bg-white/[0.06] border border-[#303841]/10 dark:border-white/10 text-[#0f0f0f]/60 dark:text-[#8EA0AA] group-hover:bg-[#FFB700]/12 group-hover:border-[#FFB700]/30 group-hover:text-[#FFB700]"
                      }`}
                    >
                      <Icon size={19} />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#0f0f0f]/60 dark:text-[#8EA0AA]">
                      {m.tag}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#0f0f0f] dark:text-white leading-snug mb-2 group-hover:text-[#FFB700] transition-colors duration-200">
                    {m.name}
                  </h3>
                  <p className="text-sm text-[#0f0f0f]/60 dark:text-[#8EA0AA] leading-relaxed mb-5">
                    {m.blurb}
                  </p>

                  {/* Expand cue */}
                  <div className="mt-auto inline-flex items-center gap-1.5 text-[12px] font-bold text-[#0f0f0f]/60 dark:text-[#8EA0AA] group-hover:text-[#FFB700] transition-colors duration-200">
                    {isActive ? "Hide details" : "See how it works"}
                    <ChevronDown
                      size={14}
                      className="transition-transform duration-300"
                      style={{ transform: isActive ? "rotate(180deg)" : "none" }}
                    />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Inline panel — the matching section opens on tap */}
        <AnimatePresence initial={false}>
          {active !== null && (
            <motion.div
              key={active}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-5">
                {/* Services-Only → Solutions section */}
                {active === 0 && (
                  <div className="rounded-2xl border border-[#FFB700]/30 overflow-hidden">
                    <Solutions />
                  </div>
                )}

                {/* Technology-Only → AI & Technology section */}
                {active === 1 && (
                  <div className="rounded-2xl border border-[#FFB700]/30 overflow-hidden">
                    <AITechnology />
                  </div>
                )}

                {/* Hybrid → concise inline detail */}
                {active === 2 && current && CurrentIcon && (
                  <div className="rounded-2xl border border-[#FFB700]/35 bg-[#F7F7F7] dark:bg-[#3A4750] p-7 relative overflow-hidden">
                    <div
                      className="absolute inset-x-0 top-0 h-px"
                      style={{ background: "linear-gradient(90deg, transparent, rgba(255,183,0,0.7) 50%, transparent)" }}
                    />
                    <div className="grid lg:grid-cols-[1fr_1.2fr] gap-7 items-start">
                      <div>
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-11 h-11 rounded-xl bg-[#FFB700]/12 border border-[#FFB700]/30 flex items-center justify-center flex-shrink-0">
                            <CurrentIcon size={19} className="text-[#FFB700]" />
                          </div>
                          <h3 className="text-xl font-bold text-[#0f0f0f] dark:text-white leading-tight">
                            {current.name}
                          </h3>
                        </div>
                        <p className="text-sm text-[#0f0f0f]/60 dark:text-[#A0B0BA] leading-relaxed mb-5">
                          {current.intro}
                        </p>
                        <Link
                          href="/contact#demo"
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FFB700] text-[#0f0f0f] text-sm font-bold rounded-xl hover:bg-[#e0b010] transition-colors group"
                        >
                          Book a demo
                          <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-x-5 gap-y-3">
                        {current.points.map((pt) => (
                          <div key={pt} className="flex items-start gap-2.5">
                            <Check size={14} strokeWidth={3} className="text-[#3FB984] shrink-0 mt-0.5" />
                            <span className="text-[13px] text-[#0f0f0f]/60 dark:text-[#B0BFC8] leading-snug">{pt}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Onshore / offshore / blended note */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5 py-4 rounded-xl
                     border border-[#D4D4D4] dark:border-[#445060] bg-[#F7F7F7] dark:bg-[#3A4750]/40"
        >
          <span className="text-xs font-semibold text-[#0f0f0f]/60 dark:text-[#B0BFC8]">
            Every model is available:
          </span>
          {["Onshore", "Offshore", "Blended"].map((loc) => (
            <span key={loc} className="flex items-center gap-1.5 text-xs text-[#0f0f0f]/60 dark:text-[#8EA0AA]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFB700]" />
              {loc}
            </span>
          ))}
          <Link
            href="/contact#demo"
            className="ml-auto inline-flex items-center gap-1.5 text-xs font-bold text-[#0f0f0f] dark:text-[#FFB700] hover:gap-2.5 transition-all group"
          >
            Find your model
            <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
