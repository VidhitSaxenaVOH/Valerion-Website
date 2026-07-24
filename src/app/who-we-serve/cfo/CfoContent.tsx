"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight, ArrowDownRight, ArrowUpRight, Check,
  UserCheck, Code2, FileText, ShieldAlert, Wallet, ShieldCheck, LineChart,
  Users, Workflow, Cpu, BadgeCheck,
} from "lucide-react";
import SectionBadge from "@/components/SectionBadge";

const GREEN = "#3FB984";
const ease = [0.22, 1, 0.36, 1] as const;

/* ─────────────────────────────  Visual building blocks (illustrative UI)  ───────────────────────────── */

function VCard({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-[#D4D4D4] dark:border-[#445060] bg-white dark:bg-[#2C353D] shadow-xl dark:shadow-2xl dark:shadow-black/30 overflow-hidden">
      <div className="h-[2px]" style={{ background: "linear-gradient(90deg, transparent, #FFC717 50%, transparent)" }} />
      <div className="p-5 sm:p-6">
        <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#607882] dark:text-[#8EA0AA] mb-4">{label}</div>
        {children}
      </div>
    </div>
  );
}

function RevenueVisual() {
  const rows = [
    { code: "99285", desc: "ED Visit · High Complexity" },
    { code: "93010", desc: "ECG Interpretation" },
    { code: "J1200", desc: "Diphenhydramine Inj." },
    { code: "99453", desc: "Remote Monitoring Setup" },
  ];
  return (
    <VCard label="Charge Capture">
      <div className="flex flex-col gap-2">
        {rows.map((r, i) => (
          <motion.div key={r.code} initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
            className="flex items-center gap-3 p-2.5 rounded-lg bg-[#F7F7F7] dark:bg-[#3A4750] border border-[#E4E4E4] dark:border-[#445060]">
            <Check size={14} strokeWidth={3} style={{ color: GREEN }} className="shrink-0" />
            <span className="text-xs font-bold text-[#303841] dark:text-white tabular-nums w-12">{r.code}</span>
            <span className="text-xs text-[#607882] dark:text-[#8EA0AA] flex-1 truncate">{r.desc}</span>
          </motion.div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2 p-3 rounded-lg bg-[#FFC717]/10 border border-[#FFC717]/25">
        <Check size={15} strokeWidth={3} style={{ color: GREEN }} />
        <span className="text-xs font-semibold text-[#3A4750] dark:text-[#B0BFC8]">Every charge captured &amp; validated</span>
      </div>
    </VCard>
  );
}

function DenialsVisual() {
  const steps = [
    { label: "Claims submitted",       val: "Received",  w: 100, color: "#556070" },
    { label: "Clean on first pass",    val: "Validated", w: 92,  color: GREEN },
    { label: "Flagged pre-submission", val: "Caught",    w: 26,  color: "#FFC717" },
  ];
  return (
    <VCard label="Denial Prevention">
      <div className="flex flex-col gap-3.5">
        {steps.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.1 + i * 0.1 }}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-[#607882] dark:text-[#8EA0AA]">{s.label}</span>
              <span className="text-[10px] font-bold uppercase tracking-wide text-[#3A4750] dark:text-[#B0BFC8]">{s.val}</span>
            </div>
            <div className="h-2 rounded-full bg-[#EEEEEE] dark:bg-[#3A4750] overflow-hidden">
              <motion.div className="h-full rounded-full" style={{ background: s.color }} initial={{ width: 0 }} whileInView={{ width: `${s.w}%` }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.15 + i * 0.1, ease }} />
            </div>
          </motion.div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2 p-3 rounded-lg bg-[#FFC717]/10 border border-[#FFC717]/25">
        <span style={{ color: GREEN }}><ArrowDownRight size={16} /></span>
        <span className="text-xs font-semibold text-[#3A4750] dark:text-[#B0BFC8]">Preventable denials</span>
        <span className="ml-auto text-lg font-black text-[#FFC717]">89% fewer</span>
      </div>
    </VCard>
  );
}

function CashFlowVisual() {
  const buckets = [
    { label: "0–30", w: 90 }, { label: "31–60", w: 46 }, { label: "61–90", w: 24 }, { label: "90+", w: 12 },
  ];
  return (
    <VCard label="A/R Aging">
      <div className="flex items-end gap-3 h-32 mb-4">
        {buckets.map((b, i) => (
          <div key={b.label} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
            <motion.div className="w-full rounded-t-md" style={{ background: i === 0 ? "#FFC717" : `rgba(255,199,23,${0.5 - i * 0.1})` }}
              initial={{ height: 0 }} whileInView={{ height: `${b.w}%` }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 + i * 0.08, ease }} />
            <span className="text-[10px] text-[#607882] dark:text-[#8EA0AA]">{b.label}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 p-3 rounded-lg bg-[#FFC717]/10 border border-[#FFC717]/25">
        <span style={{ color: GREEN }}><ArrowDownRight size={16} /></span>
        <span className="text-xs font-semibold text-[#3A4750] dark:text-[#B0BFC8]">Aged A/R trending down</span>
      </div>
    </VCard>
  );
}

function AnalyticsVisual() {
  return (
    <VCard label="Revenue Analytics">
      <div className="grid grid-cols-2 gap-3 mb-4">
        {[{ l: "Coding Accuracy", v: "99.7%" }, { l: "Real-time KPIs", v: "Live" }].map((t) => (
          <div key={t.l} className="rounded-lg border border-[#E4E4E4] dark:border-[#445060] bg-[#F7F7F7] dark:bg-[#3A4750] p-3">
            <div className="text-xl font-black text-[#FFC717] tabular-nums leading-none">{t.v}</div>
            <div className="text-[10px] uppercase tracking-widest text-[#607882] dark:text-[#8EA0AA] font-semibold mt-1">{t.l}</div>
          </div>
        ))}
      </div>
      <div className="text-[10px] font-bold uppercase tracking-widest text-[#607882] dark:text-[#8EA0AA] mb-2">Net Revenue Trend</div>
      <svg viewBox="0 0 300 90" className="w-full h-20" preserveAspectRatio="none">
        <defs>
          <linearGradient id="cfoArea" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#FFC717" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#FFC717" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path d="M0,72 L50,54 L100,60 L150,38 L200,44 L250,24 L300,16 L300,90 L0,90 Z" fill="url(#cfoArea)"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.35 }} />
        <motion.path d="M0,72 L50,54 L100,60 L150,38 L200,44 L250,24 L300,16" fill="none" stroke="#FFC717" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease }} />
      </svg>
    </VCard>
  );
}

function ComplianceVisual() {
  const checks = ["Coding accuracy audited", "Documentation validated", "Payer rules current", "PHI safeguards verified"];
  const badges = ["HIPAA", "ISO 27001", "SOC 2"];
  return (
    <VCard label="Audit & Compliance">
      <div className="flex flex-col gap-2 mb-4">
        {checks.map((c, i) => (
          <motion.div key={c} initial={{ opacity: 0, x: 10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: 0.1 + i * 0.08 }}
            className="flex items-center gap-2.5 p-2.5 rounded-lg bg-[#F7F7F7] dark:bg-[#3A4750] border border-[#E4E4E4] dark:border-[#445060]">
            <span className="w-5 h-5 rounded-md flex items-center justify-center shrink-0" style={{ background: `${GREEN}1f`, color: GREEN }}><Check size={12} strokeWidth={3} /></span>
            <span className="text-xs text-[#303841] dark:text-[#C8D2D8] flex-1">{c}</span>
            <span className="text-[9px] font-bold uppercase tracking-wide" style={{ color: GREEN }}>Passed</span>
          </motion.div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {badges.map((b) => (
          <span key={b} className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#FFC717]/10 border border-[#FFC717]/25 text-[11px] font-bold text-[#303841] dark:text-[#FFC717]">
            <BadgeCheck size={13} className="text-[#FFC717]" />{b}
          </span>
        ))}
      </div>
    </VCard>
  );
}

/* ─────────────────────────────  Feature block (alternating) — verbatim copy  ───────────────────────────── */

type Feature = { num: string; title: string; body: string; visual: React.ReactNode };

const features: Feature[] = [
  {
    num: "01",
    title: "Improve Revenue Capture",
    body: "Identify missed reimbursement opportunities, strengthen charge capture processes, and ensure accurate coding that reflects the full value of the care delivered.",
    visual: <RevenueVisual />,
  },
  {
    num: "02",
    title: "Reduce Claim Denials",
    body: "Minimize preventable denials through accurate documentation, coding validation, eligibility verification, and proactive denial management strategies.",
    visual: <DenialsVisual />,
  },
  {
    num: "03",
    title: "Improve Cash Flow",
    body: "Accelerate claims processing, streamline payment reconciliation, and strengthen accounts receivable management to improve financial stability.",
    visual: <CashFlowVisual />,
  },
  {
    num: "04",
    title: "Gain Financial Visibility",
    body: "Leverage reporting and analytics that provide actionable insights into key revenue cycle metrics, enabling better planning and informed decision making.",
    visual: <AnalyticsVisual />,
  },
  {
    num: "05",
    title: "Strengthen Compliance",
    body: "Maintain confidence in coding accuracy, documentation quality, and regulatory compliance through comprehensive audits and quality assurance programs.",
    visual: <ComplianceVisual />,
  },
];

function FeatureBlock({ index, f }: { index: number; f: Feature }) {
  const reverse = index % 2 === 1;
  return (
    <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
      {/* Copy */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-70px" }} transition={{ duration: 0.6, ease }}
        className={reverse ? "lg:order-2" : ""}
      >
        <div className="flex items-center gap-3 mb-4">
          <span className="text-sm font-black text-[#FFC717] tabular-nums">{f.num}</span>
          <span className="w-8 h-[2px] bg-[#FFC717]/40" />
        </div>
        <h3 className="text-2xl md:text-[2rem] font-black text-[#303841] dark:text-white leading-[1.12] mb-4">{f.title}</h3>
        <p className="text-[15px] md:text-base text-[#3A4750] dark:text-[#A0B0BA] leading-relaxed max-w-lg">{f.body}</p>
      </motion.div>

      {/* Visual */}
      <motion.div
        initial={{ opacity: 0, x: reverse ? -30 : 30, y: 12 }} whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, margin: "-70px" }} transition={{ duration: 0.7, ease }}
        className={reverse ? "lg:order-1" : ""}
      >
        {f.visual}
      </motion.div>
    </div>
  );
}

/* ─────────────────────────────  Support / Why data  ───────────────────────────── */

const supportFns = [
  { icon: UserCheck, label: "Patient Access" },
  { icon: Code2, label: "Medical Coding" },
  { icon: FileText, label: "Claims Management" },
  { icon: ShieldAlert, label: "Denial Prevention" },
  { icon: Wallet, label: "Payment Reconciliation" },
  { icon: ShieldCheck, label: "Revenue Integrity" },
  { icon: LineChart, label: "Financial Analytics" },
];

const whyPillars = [
  { icon: Users, title: "Experienced Professionals", desc: "Senior healthcare and finance experts working alongside certified coders and auditors." },
  { icon: Workflow, title: "Proven Processes", desc: "Battle-tested workflows refined across two decades of revenue-cycle delivery." },
  { icon: Cpu, title: "Technology-Enabled Insight", desc: "AI-assisted coding and real-time analytics that surface exactly what matters." },
];

const stats = [
  { value: "$2B+", label: "Revenue Recovered" },
  { value: "89%", label: "Fewer Denials" },
  { value: "99.7%", label: "Coding Accuracy" },
  { value: "20+", label: "Years of Experience" },
];

/* ─────────────────────────────  Page  ───────────────────────────── */

export default function CfoContent() {
  const reduce = useReducedMotion();
  const bars = [42, 58, 50, 71, 64, 83, 92];

  return (
    <>
      {/* ══════════ HERO ══════════ */}
      <section className="relative pt-28 pb-16 md:pt-32 md:pb-20 overflow-hidden bg-white dark:bg-[#303841]">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 50% at 82% 12%, rgba(245,197,24,0.10) 0%, transparent 60%)" }} />
        <div className="absolute inset-0 pointer-events-none opacity-[0.04] dark:opacity-[0.05]" style={{ backgroundImage: "linear-gradient(rgba(245,197,24,1) 1px, transparent 1px), linear-gradient(90deg, rgba(245,197,24,1) 1px, transparent 1px)", backgroundSize: "72px 72px" }} />

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
            <SectionBadge className="mb-5">Who We Serve · For CFOs</SectionBadge>
            <h1 className="text-[clamp(2rem,5vw,3.4rem)] font-black leading-[1.05] tracking-tight text-[#303841] dark:text-white mb-4">
              Solutions for Chief <span className="text-[#FFC717]">Financial Officers</span>
            </h1>
            <p className="text-lg md:text-xl font-semibold text-[#3A4750] dark:text-[#C8D2D8] mb-5">
              Strengthening Financial Performance Across the Revenue Cycle
            </p>
            <p className="text-[15px] text-[#3A4750] dark:text-[#A0B0BA] leading-relaxed mb-4 max-w-xl">
              As a Chief Financial Officer, balancing financial performance with
              operational efficiency has never been more challenging. Rising
              administrative costs, evolving payer requirements, staffing shortages,
              and increasing reimbursement pressures demand a strategic approach to
              revenue cycle management.
            </p>
            <p className="text-[15px] text-[#3A4750] dark:text-[#A0B0BA] leading-relaxed mb-8 max-w-xl">
              At Valerion Health, we help healthcare organizations improve financial
              outcomes by optimizing every stage of the revenue cycle. Our Revenue
              Cycle Management and Health Information Management solutions are designed
              to reduce revenue leakage, improve cash flow, strengthen compliance, and
              provide the visibility needed to make informed financial decisions.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link href="/contact#demo" className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-base text-black bg-[#FFC717] hover:bg-[#e0b010] transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]">
                Book a Demo <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-base border-2 border-[#FFC717]/60 text-[#303841] dark:text-[#FFC717] hover:bg-[#FFC717]/10 hover:border-[#FFC717] transition-all duration-200">
                Talk to an Expert
              </Link>
            </div>
          </motion.div>

          {/* Hero dashboard (illustrative) */}
          <motion.div initial={{ opacity: 0, y: 30, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.7, delay: 0.15, ease }}>
            <div className="rounded-2xl overflow-hidden border border-[#D4D4D4] dark:border-[#445060] bg-white dark:bg-[#2C353D] shadow-xl dark:shadow-2xl dark:shadow-black/40">
              <div className="h-[2px]" style={{ background: "linear-gradient(90deg, transparent, #FFC717 50%, transparent)" }} />
              <div className="flex items-center gap-2 px-4 py-3 border-b border-[#E4E4E4] dark:border-[#445060] bg-[#F0F0F0] dark:bg-[#445060]">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#d4d4d8] dark:bg-white/20" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#d4d4d8] dark:bg-white/20" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#d4d4d8] dark:bg-white/20" />
                </div>
                <div className="ml-2 flex-1 rounded px-3 py-1 text-[11px] bg-[#ebebeb] dark:bg-black/25 text-[#607882] dark:text-white/55">app.valerionhealth.com/cfo</div>
                <span className="flex items-center gap-1.5 text-[10px] font-medium text-[#FFC717]">
                  <motion.span className="w-1.5 h-1.5 rounded-full bg-[#FFC717] inline-block" animate={reduce ? {} : { scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }} transition={{ duration: 1.8, repeat: Infinity }} />
                  Live
                </span>
              </div>
              <div className="p-5">
                <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#607882] dark:text-[#8EA0AA] mb-4">Financial Overview</div>
                <div className="grid grid-cols-2 gap-3 mb-5">
                  {[{ v: "89%", l: "Denial Reduction", d: "down" }, { v: "99.7%", l: "Coding Accuracy", d: "up" }, { v: "$2B+", l: "Revenue Recovered", d: "up" }, { v: "24hr", l: "Avg Turnaround", d: "down" }].map((k, i) => (
                    <motion.div key={k.l} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.35 + i * 0.08 }}
                      className="rounded-xl border border-[#E4E4E4] dark:border-[#445060] bg-[#F7F7F7] dark:bg-[#3A4750] p-3.5">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-2xl font-black text-[#FFC717] leading-none tabular-nums">{k.v}</span>
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-md" style={{ background: `${GREEN}1f`, color: GREEN }}>
                          {k.d === "up" ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                        </span>
                      </div>
                      <div className="text-[10px] uppercase tracking-widest text-[#607882] dark:text-[#8EA0AA] font-semibold">{k.l}</div>
                    </motion.div>
                  ))}
                </div>
                <div className="rounded-xl border border-[#E4E4E4] dark:border-[#445060] bg-[#F7F7F7] dark:bg-[#3A4750] p-4">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[#607882] dark:text-[#8EA0AA] mb-3">Net Revenue Trend</div>
                  <div className="flex items-end gap-1.5 h-20">
                    {bars.map((h, i) => (
                      <motion.div key={i} className="flex-1 rounded-t" style={{ background: i === bars.length - 1 ? "#FFC717" : "rgba(255,199,23,0.35)" }}
                        initial={{ height: reduce ? `${h}%` : 0 }} animate={{ height: `${h}%` }} transition={{ duration: 0.6, delay: 0.5 + i * 0.06, ease }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════ STATS BAND ══════════ */}
      <section className="py-10 bg-[#303841] dark:bg-[#2C353D] border-y border-[#445060]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-y-8">
          {stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.08 }}
              className="text-center md:border-r last:border-r-0 border-[#445060]">
              <div className="text-4xl md:text-5xl font-black text-[#FFC717] tabular-nums leading-none">{s.value}</div>
              <div className="text-[11px] uppercase tracking-widest text-[#9CB0BB] font-semibold mt-2">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════ PRIORITIES — FEATURE BLOCKS ══════════ */}
      <section className="py-16 md:py-20 bg-white dark:bg-[#303841]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}
            className="text-center max-w-2xl mx-auto mb-14 md:mb-20">
            <SectionBadge className="mb-4">What We Deliver</SectionBadge>
            <h2 className="text-4xl md:text-5xl font-black text-[#303841] dark:text-white leading-tight mb-3">
              Your Priorities. <span className="text-[#FFC717]">Our Expertise.</span>
            </h2>
            <p className="text-[#3A4750] dark:text-[#A0B0BA] text-base leading-relaxed">
              Every financial decision shapes your organization&apos;s future. Our
              solutions drive measurable revenue gains — with less operational complexity.
            </p>
          </motion.div>

          <div className="flex flex-col gap-20 md:gap-28">
            {features.map((f, i) => (
              <FeatureBlock key={f.num} index={i} f={f} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ HOW WE SUPPORT ══════════ */}
      <section className="py-16 bg-[#F5F5F5] dark:bg-[#3A4750]">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}>
            <SectionBadge className="mb-4">End-to-End Support</SectionBadge>
            <h2 className="text-3xl md:text-4xl font-black text-[#303841] dark:text-white leading-tight mb-4">How We Support CFOs</h2>
            <p className="text-[15px] text-[#3A4750] dark:text-[#A0B0BA] leading-relaxed mb-4">
              Our teams work alongside your finance and revenue cycle leaders to deliver
              scalable solutions across the entire revenue cycle, including patient
              access, medical coding, claims management, denial prevention, payment
              reconciliation, revenue integrity, and financial analytics.
            </p>
            <p className="text-[15px] text-[#3A4750] dark:text-[#A0B0BA] leading-relaxed mb-6">
              Whether you need support for a specific function or an end-to-end revenue
              cycle strategy, we provide expertise and flexibility to help your
              organization achieve sustainable financial growth.
            </p>
            <Link href="/contact#demo" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FFC717] text-[#303841] text-sm font-bold hover:bg-[#e0b010] transition-colors group">
              Design your RCM strategy <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1, ease }}
            className="rounded-2xl border border-[#D4D4D4] dark:border-[#445060] bg-white dark:bg-[#303841] p-6 sm:p-7">
            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#607882] dark:text-[#8EA0AA] mb-5">Capabilities across the cycle</div>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {supportFns.map((f, i) => {
                const Icon = f.icon;
                return (
                  <motion.div key={f.label} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: 0.1 + i * 0.05 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-[#F7F7F7] dark:bg-[#3A4750] border border-[#E4E4E4] dark:border-[#445060]">
                    <span className="w-8 h-8 rounded-lg bg-[#FFC717]/12 border border-[#FFC717]/25 flex items-center justify-center flex-shrink-0">
                      <Icon size={15} className="text-[#FFC717]" />
                    </span>
                    <span className="text-[13px] font-semibold text-[#303841] dark:text-[#EEEEEE]">{f.label}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════ WHY CFOs CHOOSE ══════════ */}
      <section className="py-16 bg-white dark:bg-[#303841]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}
            className="text-center max-w-2xl mx-auto mb-12">
            <SectionBadge className="mb-4">Why Valerion</SectionBadge>
            <h2 className="text-4xl md:text-5xl font-black text-[#303841] dark:text-white leading-tight mb-3">
              Why CFOs Choose <span className="text-[#FFC717]">Valerion Health</span>
            </h2>
            <p className="text-[#3A4750] dark:text-[#A0B0BA] text-base leading-relaxed">
              Healthcare organizations trust Valerion Health because we understand that
              financial performance depends on operational excellence. By combining
              experienced professionals, proven processes, and technology-enabled
              insights, we help organizations improve revenue outcomes while maintaining
              the highest standards of quality and compliance.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-5">
            {whyPillars.map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.div key={p.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay: i * 0.1, ease }}
                  className="p-6 rounded-2xl border border-[#D4D4D4] dark:border-[#445060] bg-[#F7F7F7] dark:bg-[#3A4750] text-center shadow-sm dark:shadow-none">
                  <div className="w-12 h-12 rounded-xl bg-[#FFC717]/12 border border-[#FFC717]/25 flex items-center justify-center mx-auto mb-4">
                    <Icon size={22} className="text-[#FFC717]" />
                  </div>
                  <h3 className="text-base font-black text-[#303841] dark:text-white mb-2">{p.title}</h3>
                  <p className="text-sm text-[#3A4750] dark:text-[#8EA0AA] leading-relaxed">{p.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════ CTA ══════════ */}
      <section className="py-16 bg-[#F5F5F5] dark:bg-[#3A4750]">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, ease }}
            className="relative rounded-2xl border border-[#D4D4D4] dark:border-[#445060] bg-white dark:bg-[#303841] px-6 sm:px-10 py-14 text-center overflow-hidden shadow-md dark:shadow-none">
            <div className="absolute inset-x-0 top-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(245,197,24,0.7) 50%, transparent)" }} />
            <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(245,197,24,0.06) 0%, transparent 60%)" }} />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-black text-[#303841] dark:text-white leading-tight mb-4">
                Let&apos;s Improve Financial <span className="text-[#FFC717]">Performance Together</span>
              </h2>
              <p className="text-[#3A4750] dark:text-[#A0B0BA] text-base leading-relaxed max-w-2xl mx-auto mb-8">
                Partner with Valerion Health to build a stronger, more resilient revenue
                cycle that supports sustainable growth and better business outcomes.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link href="/contact#demo" className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#FFC717] text-black font-bold text-base hover:bg-[#e0b010] transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]">
                  Book a Demo <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-[#D4D4D4] dark:border-[#445060] text-[#3A4750] dark:text-[#A0B0BA] font-bold text-base hover:border-[#FFC717]/50 hover:text-[#303841] dark:hover:text-white transition-all duration-200">
                  Contact Us
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
