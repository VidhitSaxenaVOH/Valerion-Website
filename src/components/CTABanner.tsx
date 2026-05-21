"use client";

import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { motion } from "framer-motion";

export default function CTABanner() {
  return (
    <section className="py-28 bg-white dark:bg-[#0a0a0a] relative overflow-hidden">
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
          className="relative bg-[#EEEEEE] dark:bg-[#303841] border border-[#e4e4e7] dark:border-[#3A4750] rounded-2xl px-8 py-16 overflow-hidden shadow-md dark:shadow-none"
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
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#f5c518]/10 border border-[#f5c518]/20 rounded-full text-xs text-[#92400e] dark:text-[#f5c518] mb-6">
              Get Started Today
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="text-4xl md:text-6xl font-black text-[#303841] dark:text-white mb-4"
          >
            Ready to Reclaim
            <br />
            <span className="text-[#f5c518]">Your Revenue?</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-[#3A4750] dark:text-[#A0B0BA] text-lg mb-10 max-w-xl mx-auto leading-relaxed"
          >
            Book a free 30-minute strategy session. We&apos;ll audit your current
            denial rate and show you exactly where you&apos;re leaving money on the table.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.38 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/contact#demo"
              className="group flex items-center gap-2 px-8 py-4 bg-[#f5c518] text-black font-bold text-base rounded-xl
                         hover:bg-[#e0b010] transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]
                         relative overflow-hidden"
            >
              <span className="relative z-10">Book Free Strategy Session</span>
              <ArrowRight size={16} className="relative z-10 group-hover:translate-x-0.5 transition-transform" />
              <span className="absolute inset-0 -skew-x-12 translate-x-[-110%] group-hover:translate-x-[110%] transition-transform duration-500 bg-white/20" />
            </Link>
            <a
              href="mailto:hello@valerionhealth.com"
              className="flex items-center gap-2 px-8 py-4 border border-[#d4d4d8] dark:border-[#3A4750]
                         text-[#3A4750] dark:text-[#999] text-base rounded-xl
                         hover:border-[#f5c518]/50 hover:text-[#303841] dark:hover:text-white transition-all duration-200"
            >
              <Mail size={15} />
              hello@valerionhealth.com
            </a>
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
