"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { DollarSign, ShieldCheck, Layers, ArrowRight, Check } from "lucide-react";
import SectionBadge from "./SectionBadge";

const personas = [
  {
    icon: DollarSign,
    role: "Chief Financial Officers",
    promise: "Increase reimbursement. Reduce avoidable leakage.",
    body: "Get a clean, real-time line of sight into net revenue — and stop preventable denials from quietly eroding your margin.",
    points: [
      "Recover revenue lost to undercoding & denials",
      "Lower cost-to-collect with blended delivery",
      "Live KPIs, payer benchmarks & A/R visibility",
    ],
    metric: "$2B+",
    metricLabel: "Revenue recovered",
    href: "/solutions/cfo",
  },
  {
    icon: ShieldCheck,
    role: "HIM & Coding Leaders",
    promise: "Maintain coding accuracy and compliance.",
    body: "Keep accuracy high and audits boring — with credentialed coders and a documentation layer that holds up under scrutiny.",
    points: [
      "99.7% coding accuracy across 30+ specialties",
      "AAPC / AHIMA / ACDIS-certified coders",
      "Audit-ready CDI & compliance monitoring",
    ],
    metric: "99.7%",
    metricLabel: "Coding accuracy",
    href: "/solutions/him",
  },
  {
    icon: Layers,
    role: "Revenue Cycle Leaders",
    promise: "Scale operations without increasing overhead.",
    body: "Flex capacity up or down without hiring — clear backlogs, hold turnaround, and keep the cycle moving around the clock.",
    points: [
      "Add coding & billing capacity without headcount",
      "Clear DNFB backlogs, hold 24hr turnaround",
      "Onshore, offshore, or blended — your call",
    ],
    metric: "24hr",
    metricLabel: "Turnaround time",
    href: "/solutions/revenue-cycle",
  },
];

export default function BuyerPersonas() {
  return (
    <section className="py-16 bg-white dark:bg-[#303841] relative overflow-hidden">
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
          <SectionBadge variant="eyebrow" code="06" className="mb-4">Built for Your Role</SectionBadge>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-none text-[#0f0f0f] dark:text-white mb-3">
            One Partner.
            <br />
            <span className="text-[#FFB700]">Every Outcome You Answer For.</span>
          </h2>
          <p className="text-[#0f0f0f]/60 dark:text-[#A0B0BA] text-base leading-relaxed">
            The metric you&apos;re measured on isn&apos;t the same as the person next to
            you. Here&apos;s how Valerion moves the number that matters to you.
          </p>
        </motion.div>

        {/* Persona cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {personas.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.role}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex flex-col p-6 rounded-2xl border border-[#D4D4D4] dark:border-[#445060]
                           bg-[#F7F7F7] dark:bg-[#3A4750] shadow-sm dark:shadow-none
                           hover:-translate-y-1.5 hover:border-[#FFB700]/45 hover:shadow-lg dark:hover:shadow-none
                           hover:bg-white dark:hover:bg-[#445060] transition-all duration-300"
              >
                {/* Top shimmer on hover */}
                <div
                  className="absolute inset-x-0 top-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "linear-gradient(90deg, transparent, rgba(255,183,0,0.7) 50%, transparent)" }}
                />

                {/* Icon + role */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#303841]/[0.05] dark:bg-white/[0.06] border border-[#303841]/10 dark:border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#FFB700]/12 group-hover:border-[#FFB700]/30 transition-colors duration-300">
                    <Icon size={19} className="text-[#0f0f0f]/60 dark:text-[#8EA0AA] group-hover:text-[#FFB700] transition-colors duration-300" />
                  </div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#0f0f0f]/60 dark:text-[#8EA0AA]">
                    {p.role}
                  </div>
                </div>

                {/* Promise */}
                <h3 className="text-lg font-bold text-[#0f0f0f] dark:text-white leading-snug mb-3">
                  {p.promise}
                </h3>
                <p className="text-sm text-[#0f0f0f]/60 dark:text-[#8EA0AA] leading-relaxed mb-5">
                  {p.body}
                </p>

                {/* Points */}
                <div className="flex flex-col gap-2.5 mb-6">
                  {p.points.map((pt) => (
                    <div key={pt} className="flex items-start gap-2.5">
                      <Check size={14} strokeWidth={3} className="text-[#3FB984] shrink-0 mt-0.5" />
                      <span className="text-[13px] text-[#0f0f0f]/60 dark:text-[#B0BFC8] leading-snug">{pt}</span>
                    </div>
                  ))}
                </div>

                {/* Metric + link */}
                <div className="mt-auto pt-4 border-t border-[#E4E4E4] dark:border-[#445060] flex items-end justify-between">
                  <div>
                    <div className="text-2xl font-bold text-[#FFB700] leading-none tabular-nums">{p.metric}</div>
                    <div className="text-[10px] uppercase tracking-widest text-[#0f0f0f]/60 dark:text-[#7A8E98] mt-1">
                      {p.metricLabel}
                    </div>
                  </div>
                  <Link
                    href={p.href}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0f0f0f]/60 dark:text-[#8EA0AA] group-hover:text-[#FFB700] transition-colors"
                  >
                    See your fit
                    <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
