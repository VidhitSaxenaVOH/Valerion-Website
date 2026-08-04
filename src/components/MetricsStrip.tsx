"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Shield } from "lucide-react";
import { motion } from "framer-motion";

const metrics = [
  // { prefix: "",  countTo: 98.4, suffix: "%",  decimals: 1, label: "Clean Claim Rate"     },
  { prefix: "", countTo: 89,   suffix: "%",  decimals: 0, label: "Denial Reduction"     },
  { prefix: "",  countTo: 99.7, suffix: "%",  decimals: 1, label: "Coding Accuracy"      },
  { prefix: "",  countTo: 24,   suffix: "hr", decimals: 0, label: "Turnaround Time"      },
  { prefix: "$", countTo: 2,    suffix: "B+", decimals: 0, label: "Revenue Recovered"    },
  // { prefix: "",  countTo: 200,  suffix: "+",  decimals: 0, label: "Organizations Served" },
];

function useCountUp(target: number, decimals: number, duration = 1800) {
  const [val, setVal] = useState(0);
  const started = useRef(false);

  const run = useCallback(() => {
    if (started.current) return;
    started.current = true;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(parseFloat((eased * target).toFixed(decimals)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target, decimals, duration]);

  return { val, run };
}

function MetricCell({ metric, index }: { metric: (typeof metrics)[0]; index: number }) {
  const { val, run } = useCountUp(metric.countTo, metric.decimals);
  const ref = useRef<HTMLDivElement>(null);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          run();
          setTimeout(() => setComplete(true), 1900);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [run]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: 0.1 + index * 0.06 }}
      className="group flex flex-col items-center gap-1.5 py-5 relative cursor-default"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 110%, rgba(255,183,0,0.07) 0%, transparent 70%)",
            fontFamily: "var(--font-helvatica-neue)"
        }}
      />
      <motion.div
        className="text-3xl md:text-4xl font-bold text-[#FFB700] leading-none tabular-nums"
        animate={complete ? { scale: [1, 1.1, 1] } : {}}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        {metric.prefix}
        {metric.decimals > 0 ? val.toFixed(metric.decimals) : Math.floor(val)}
        {metric.suffix}
      </motion.div>
      <div className="text-[10px] text-[#0f0f0f]/60 dark:text-[#7A8E98] uppercase tracking-widest font-semibold text-center px-2">
        {metric.label}
      </div>
    </motion.div>
  );
}

export default function MetricsStrip() {
  return (
    <div className="max-w-7xl mx-auto px-6 pt-3 pb-4">
      {/* Gradient divider */}
      <div className="relative h-px w-full mb-4">
        <div className="absolute inset-0 bg-[#E4E4E4] dark:bg-[#3A4750]" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,183,0,0.5) 50%, transparent 100%)",
          }}
        />
      </div>

      {/* Stats panel */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 mb-4 rounded-2xl border border-[#D4D4D4] dark:border-[#445060]
                   bg-white dark:bg-[#303841] overflow-hidden shadow-sm dark:shadow-none
                   divide-x divide-y md:divide-y-0 divide-[#D4D4D4] dark:divide-[#445060]"
      >
        {metrics.map((m, i) => (
          <MetricCell key={m.label} metric={m} index={i} />
        ))}
      </motion.div>

      {/* Trust row */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] text-[#0f0f0f]/60 dark:text-[#7A8E98]"
      >
        <span className="flex items-center gap-1.5">
          <Shield size={10} className="text-[#FFB700]/70" />HIPAA Compliant
        </span>
        <span className="text-[#D4D4D4] dark:text-[#4A5760]">·</span>
        <span className="flex items-center gap-1.5">
          <Shield size={10} className="text-[#FFB700]/70" />ISO 27001 Certified
        </span>
        <span className="text-[#D4D4D4] dark:text-[#4A5760]">·</span>
        <span className="flex items-center gap-1.5">
          <Shield size={10} className="text-[#FFB700]/70" />SOC2 Type II Attested
        </span>
        <span className="text-[#D4D4D4] dark:text-[#4A5760]">·</span>
        <span>20+ Years of Experience</span>
        <span className="text-[#D4D4D4] dark:text-[#4A5760]">·</span>
        <span>No Long-Term Contract Required</span>
      </motion.div>
    </div>
  );
}
