"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "Their medical coding team functions as a genuine extension of our domestic operation. The quality, productivity, and turnaround times consistently meet our client benchmarks — and the experience is completely seamless from our clients' perspective. It's a cost-effective model that actually delivers.",
    role: "Operations Leader",
    org: "Leading Healthcare Information Management Company",
    initials: "OL",
    highlight: "Seamless · Cost-Effective · Client-Ready",
  },
  {
    quote:
      "From helping us select a PMS to training our staff and building out our entire RCM billing infrastructure, this team went well above what we expected. They understand how to streamline healthcare operations in a way that's both practical and impactful. In a tough year for many businesses, Valerion Health has been an invaluable part of ours.",
    role: "Administrator",
    org: "Multi-Physician Group",
    initials: "AD",
    highlight: "Full RCM Infrastructure Built End-to-End",
  },
  {
    quote:
      "We've partnered with Valerion Health for over 14 years — and in that time, they have never failed to deliver. They work side-by-side with our team, save us significant time and cost, and allow us to stay focused on what matters most. They're not a vendor. They're part of us.",
    role: "Executive",
    org: "Leading EMR Company",
    initials: "EX",
    highlight: "14+ Year Partnership · Never Failed to Deliver",
  },
];

const stats = [
  { value: "200+",  label: "Organizations Served" },
  { value: "$2B+",  label: "Revenue Recovered"    },
  { value: "98%", label: "Coding Accuracy"      },
  { value: "20+",   label: "Years of Excellence"  },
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
      className={`group relative rounded-2xl border border-[#D4D4D4] dark:border-[#445060] bg-[#EEEEEE] dark:bg-[#3A4750] overflow-hidden shadow-sm hover:shadow-xl dark:shadow-none hover:border-[#FFC717]/40 transition-all duration-300 ${className}`}
      whileTap={{ scale: 0.99 }}
    >
      {/* Top shimmer on hover */}
      <div
        className="absolute inset-x-0 top-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: "linear-gradient(90deg, transparent, rgba(255,199,23,0.7) 50%, transparent)" }}
      />
      {/* Bottom glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 50% at 50% 110%, rgba(255,199,23,0.07) 0%, transparent 70%)",
        }}
      />
      {children}
    </motion.div>
  );
}

function Stars() {
  return (
    <div className="flex gap-0.5 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={13} fill="#FFC717" stroke="#FFC717" />
      ))}
    </div>
  );
}

function HighlightBadge({ text }: { text: string }) {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFC717]/10 border border-[#FFC717]/20">
      <span className="w-1.5 h-1.5 rounded-full bg-[#FFC717] flex-shrink-0" />
      <span className="text-[10px] font-bold uppercase tracking-wider text-[#303841] dark:text-[#FFC717]">
        {text}
      </span>
    </div>
  );
}

function Person({ role, org, initials }: { role: string; org: string; initials: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-[#FFC717]/12 border border-[#FFC717]/25 flex items-center justify-center text-xs font-black text-[#FFC717] flex-shrink-0">
        {initials}
      </div>
      <div>
        <div className="text-sm font-bold text-[#303841] dark:text-[#EEEEEE] leading-none mb-0.5">{role}</div>
        <div className="text-xs text-[#3A4750] dark:text-[#7A8E98]">{org}</div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-60px" });

  const [main, ...rest] = testimonials;

  return (
    <section ref={sectionRef} className="py-14 bg-white dark:bg-[#303841] relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(255,199,23,0.04) 0%, transparent 65%)",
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
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FFC717]/10 border border-[#FFC717]/20 rounded-full text-xs text-[#303841] dark:text-[#FFC717] mb-4">
            What Our Clients Say
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2 className="text-4xl md:text-5xl font-black text-[#303841] dark:text-[#EEEEEE] leading-tight">
              Trusted by Healthcare
              <br />
              <span className="text-[#FFC717]">Organizations Across the Country</span>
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
          className="grid grid-cols-2 md:grid-cols-4 mb-8 rounded-2xl border border-[#D4D4D4] dark:border-[#445060]
                     bg-white dark:bg-[#3A4750] overflow-hidden shadow-sm dark:shadow-none
                     divide-x divide-y md:divide-y-0 divide-[#D4D4D4] dark:divide-[#445060]"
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
                  background: "radial-gradient(ellipse 80% 60% at 50% 110%, rgba(255,199,23,0.07) 0%, transparent 70%)",
                }}
              />
              <div className="text-3xl md:text-4xl font-black text-[#FFC717] leading-none tabular-nums">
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
              <span
                aria-hidden="true"
                className="absolute top-2 right-6 text-[7rem] leading-none font-black select-none pointer-events-none text-[#FFC717]"
                style={{ opacity: 0.06, fontFamily: "Georgia, serif" }}
              >
                ❝
              </span>

              <div className="relative z-10">
                <Stars />
                <blockquote className="text-xl md:text-2xl font-semibold text-[#303841] dark:text-[#EEEEEE] leading-relaxed mb-6">
                  &ldquo;{main.quote}&rdquo;
                </blockquote>
                <HighlightBadge text={main.highlight} />
              </div>

              <div className="mt-auto relative z-10 pt-4 border-t border-[#E4E4E4] dark:border-[#445060]">
                <Person role={main.role} org={main.org} initials={main.initials} />
              </div>
            </div>
          </CardWrap>

          {/* ── Right column: two stacked cards ── */}
          <div className="flex flex-col gap-4">
            {rest.map((t, i) => (
              <CardWrap key={t.org} delay={0.26 + i * 0.1} className="flex-1 flex flex-col">
                <div className="flex flex-col flex-1 p-6 gap-5">
                  <div>
                    <Stars />
                    <blockquote className="text-sm text-[#303841] dark:text-[#C8D2D8] leading-relaxed">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="mt-auto space-y-4">
                    <HighlightBadge text={t.highlight} />
                    <div className="pt-3 border-t border-[#E4E4E4] dark:border-[#445060]">
                      <Person role={t.role} org={t.org} initials={t.initials} />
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
