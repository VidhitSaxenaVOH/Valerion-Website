"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, ArrowRight, TrendingUp } from "lucide-react";

const testimonials = [
  {
    quote:
      "Valerion Health transformed our revenue cycle from a constant source of stress into a well-oiled machine. Our denial rate dropped from 11% to under 3% in just six months.",
    name: "Dr. Sarah Mitchell",
    role: "Medical Director",
    org: "Blue Ridge Family Practice",
    initials: "SM",
    metric: { label: "Denial Rate", before: "11%", after: "2.8%", delta: "−75%" },
  },
  {
    quote:
      "We were skeptical about outsourcing our coding — we'd been burned before. Valerion's onshore team gave us the transparency and measurable results we needed to trust the process.",
    name: "James Kowalski",
    role: "CFO",
    org: "Midwest Critical Access Network",
    initials: "JK",
    metric: { label: "First-Pass Rate", before: "71%", after: "97%", delta: "+37%" },
  },
  {
    quote:
      "The RCM analytics dashboard alone was worth the switch. We finally have real-time A/R visibility that we could never get from our previous vendor.",
    name: "Priya Nambiar",
    role: "Revenue Cycle Director",
    org: "CareFirst Physician Group",
    initials: "PN",
    metric: { label: "A/R Days", before: "52 days", after: "28 days", delta: "−46%" },
  },
];

const stats = [
  { value: "200+",  label: "Organizations Served" },
  { value: "$2B+",  label: "Revenue Recovered"    },
  { value: "98.4%", label: "First-Pass Rate"       },
  { value: "20+",   label: "Years of Excellence"   },
];

/* ── Shared card wrapper ── */
function CardWrap({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
      className={`group relative rounded-2xl border border-[#D4D4D4] dark:border-[#3A4750] bg-[#EEEEEE] dark:bg-[#303841] overflow-hidden shadow-sm hover:shadow-xl dark:shadow-none hover:border-[#f5c518]/40 transition-all duration-300 ${className}`}
      style={{ boxShadow: "0 0 0 0 rgba(245,197,24,0)" }}
      whileTap={{ scale: 0.99 }}
    >
      {/* Top shimmer on hover */}
      <div
        className="absolute inset-x-0 top-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(245,197,24,0.7) 50%, transparent)",
        }}
      />
      {/* Bottom glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 110%, rgba(245,197,24,0.07) 0%, transparent 70%)",
        }}
      />
      {children}
    </motion.div>
  );
}

/* ── Stars ── */
function Stars() {
  return (
    <div className="flex gap-0.5 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={13} fill="#f5c518" stroke="#f5c518" />
      ))}
    </div>
  );
}

/* ── Metric badge ── */
function MetricBadge({
  metric,
}: {
  metric: { label: string; before: string; after: string; delta: string };
}) {
  return (
    <div className="inline-flex flex-wrap items-center gap-3 px-4 py-2.5 rounded-xl bg-[#f5c518]/10 border border-[#f5c518]/20">
      <span className="text-[9px] font-bold uppercase tracking-widest text-[#78350f] dark:text-[#f5c518]/70">
        {metric.label}
      </span>
      <div className="flex items-center gap-2">
        <span className="text-xs text-[#607882] dark:text-[#7A8E98] line-through">{metric.before}</span>
        <ArrowRight size={11} className="text-[#f5c518]/60" />
        <span className="text-sm font-black text-[#92400e] dark:text-[#f5c518]">{metric.after}</span>
      </div>
      <span className="flex items-center gap-1 text-[10px] font-black text-[#78350f] dark:text-[#f5c518] bg-[#f5c518]/10 px-2 py-0.5 rounded-md">
        <TrendingUp size={9} />
        {metric.delta}
      </span>
    </div>
  );
}

/* ── Person row ── */
function Person({
  name,
  role,
  org,
  initials,
}: {
  name: string;
  role: string;
  org: string;
  initials: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-[#f5c518]/12 border border-[#f5c518]/25 flex items-center justify-center text-xs font-black text-[#f5c518] flex-shrink-0">
        {initials}
      </div>
      <div>
        <div className="text-sm font-bold text-[#303841] dark:text-white leading-none mb-0.5">{name}</div>
        <div className="text-xs text-[#3A4750] dark:text-[#7A8E98]">{role} · {org}</div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-60px" });

  const [main, ...rest] = testimonials;

  return (
    <section ref={sectionRef} className="py-24 bg-white dark:bg-[#0a0a0a] relative overflow-hidden">
      {/* Ambient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(245,197,24,0.04) 0%, transparent 65%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#f5c518]/10 border border-[#f5c518]/20 rounded-full text-xs text-[#92400e] dark:text-[#f5c518] mb-4">
            Client Stories
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2 className="text-4xl md:text-5xl font-black text-[#303841] dark:text-white leading-tight">
              Trusted by Healthcare
              <br />
              <span className="text-[#f5c518]">Leaders Nationwide</span>
            </h2>
            <p className="text-[#3A4750] dark:text-[#7A8E98] text-sm max-w-xs leading-relaxed">
              Real outcomes from organizations across every corner of the healthcare continuum.
            </p>
          </div>
        </motion.div>

        {/* ── Stats bar ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 mb-8 rounded-2xl border border-[#e4e4e7] dark:border-[#3A4750]
                     bg-white dark:bg-[#303841] overflow-hidden shadow-sm dark:shadow-none
                     divide-x divide-y md:divide-y-0 divide-[#e4e4e7] dark:divide-[#1e1e1e]"
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.15 + i * 0.07 }}
              className="group flex flex-col items-center gap-1.5 py-6 relative"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse 80% 60% at 50% 110%, rgba(245,197,24,0.07) 0%, transparent 70%)",
                }}
              />
              <div className="text-3xl md:text-4xl font-black text-[#f5c518] leading-none tabular-nums">
                {s.value}
              </div>
              <div className="text-[10px] text-[#3A4750] dark:text-[#7A8E98] uppercase tracking-widest font-semibold text-center">
                {s.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Card grid ── */}
        <div className="grid lg:grid-cols-[7fr_5fr] gap-4 items-stretch">

          {/* ── MAIN large card ── */}
          <CardWrap delay={0.18} className="flex flex-col">
            <div className="flex flex-col flex-1 p-8 gap-6 relative">
              {/* Large decorative quote mark */}
              <span
                aria-hidden="true"
                className="absolute top-2 right-6 text-[7rem] leading-none font-black select-none pointer-events-none text-[#f5c518]"
                style={{ opacity: 0.06, fontFamily: "Georgia, serif" }}
              >
                ❝
              </span>

              <div className="relative z-10">
                <Stars />
                <blockquote className="text-xl md:text-2xl font-semibold text-[#303841] dark:text-white leading-relaxed mb-6">
                  &ldquo;{main.quote}&rdquo;
                </blockquote>
                <MetricBadge metric={main.metric} />
              </div>

              <div className="mt-auto relative z-10 pt-4 border-t border-[#e4e4e7] dark:border-[#303841]">
                <Person
                  name={main.name}
                  role={main.role}
                  org={main.org}
                  initials={main.initials}
                />
              </div>
            </div>
          </CardWrap>

          {/* ── Right column: two stacked cards ── */}
          <div className="flex flex-col gap-4">
            {rest.map((t, i) => (
              <CardWrap key={t.name} delay={0.26 + i * 0.1} className="flex-1 flex flex-col">
                <div className="flex flex-col flex-1 p-6 gap-5">
                  <div>
                    <Stars />
                    <blockquote className="text-sm text-[#303841] dark:text-[#C8D2D8] leading-relaxed">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="mt-auto space-y-4">
                    <MetricBadge metric={t.metric} />
                    <div className="pt-3 border-t border-[#e4e4e7] dark:border-[#303841]">
                      <Person
                        name={t.name}
                        role={t.role}
                        org={t.org}
                        initials={t.initials}
                      />
                    </div>
                  </div>
                </div>
              </CardWrap>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
