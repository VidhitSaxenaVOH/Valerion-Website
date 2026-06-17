"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function CTABanner() {
  return (
    <section className="py-16 bg-white dark:bg-[#303841] relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 50%, rgba(245,197,24,0.05) 0%, transparent 65%)",
        }}
      />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative bg-[#EEEEEE] dark:bg-[#3A4750] border border-[#D4D4D4] dark:border-[#445060] rounded-2xl px-8 py-16 overflow-hidden shadow-md dark:shadow-none"
          style={{ boxShadow: "0 0 80px rgba(245,197,24,0.05)" }}
        >
          {/* Top accent line */}
          <div
            className="absolute inset-x-0 top-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(245,197,24,0.7) 50%, transparent)",
            }}
          />

          {/* Corner glows */}
          <div
            className="absolute top-0 right-0 w-64 h-64 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at top right, rgba(245,197,24,0.05) 0%, transparent 60%)",
            }}
          />
          <div
            className="absolute bottom-0 left-0 w-64 h-64 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at bottom left, rgba(245,197,24,0.04) 0%, transparent 60%)",
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FFC717]/10 border border-[#FFC717]/20 rounded-full text-xs text-[#303841] dark:text-[#FFC717] mb-6">
              Get Started
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="text-4xl md:text-5xl font-black text-[#303841] dark:text-[#EEEEEE] mb-4 leading-tight"
          >
            Let&apos;s Build a Stronger
            <br />
            <span className="text-[#FFC717]">Revenue Cycle Together.</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-[#3A4750] dark:text-[#A0B0BA] text-base mb-10 max-w-2xl mx-auto leading-relaxed space-y-3"
          >
            <p>
              Whether you&apos;re managing a large health system, a growing physician group, or a community clinic — Valerion Health has the expertise, the team, and the tools to help you operate more efficiently, capture more revenue, and stay confidently compliant.
            </p>
            <p>
              Start with a no-obligation discovery conversation. We&apos;ll take the time to understand your organization and show you exactly how we can help.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.38 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/contact#demo"
              className="group flex items-center gap-2 px-8 py-4 bg-[#FFC717] text-black font-bold text-base rounded-xl
                         hover:bg-[#e0b010] transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]
                         relative overflow-hidden"
            >
              <span className="relative z-10">Book a Discovery Call</span>
              <ArrowRight size={16} className="relative z-10 group-hover:translate-x-0.5 transition-transform" />
              <span className="absolute inset-0 -skew-x-12 translate-x-[-110%] group-hover:translate-x-[110%] transition-transform duration-500 bg-white/20" />
            </Link>
            <Link
              href="/solutions"
              className="flex items-center gap-2 px-8 py-4 border border-[#D4D4D4] dark:border-[#445060]
                         text-[#3A4750] dark:text-[#A0B0BA] text-base rounded-xl
                         hover:border-[#FFC717]/50 hover:text-[#303841] dark:hover:text-[#EEEEEE] transition-all duration-200"
            >
              Explore Our Solutions
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="mt-6 text-xs text-[#607882] dark:text-[#7A8E98]"
          >
            No commitment. No long-term contract. Just results.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
