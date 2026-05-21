"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "What makes Valerion Health different from other RCM vendors?",
    a: "We combine onshore client management with offshore execution — you get the responsiveness of a US-based team with the cost efficiency of a global workforce. Every client has a dedicated account manager, not a rotating support queue.",
  },
  {
    q: "How long does onboarding typically take?",
    a: "Our standard onboarding SLA is 48–72 hours for most practices. We handle EHR integration, payer credential validation, and workflow configuration before you ever see a claim go out.",
  },
  {
    q: "Is my patient data safe with Valerion?",
    a: "Absolutely. We are HIPAA-compliant and ISO 27001 certified. All data is encrypted at rest and in transit, with role-based access controls and full audit trails.",
  },
  {
    q: "Do you work with small independent practices?",
    a: "Yes. We serve practices of all sizes — from solo physicians to large health systems. Our pricing scales with your volume, so smaller practices get enterprise-grade RCM without enterprise-level costs.",
  },
  {
    q: "What specialties do your coders cover?",
    a: "Our certified coders specialize in 30+ medical specialties including surgery, orthopedics, cardiology, primary care, behavioral health, radiology, and more.",
  },
  {
    q: "Can I keep my existing EHR system?",
    a: "Yes. We are EHR-agnostic and have integrations with Epic, Athenahealth, eClinicalWorks, Kareo, DrChrono, and many others. If we haven't worked with your system, we'll build the integration.",
  },
  {
    q: "Is there a long-term contract required?",
    a: "No. We offer month-to-month agreements because we believe our results should be the reason you stay — not a contract.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-28 bg-white dark:bg-[#0a0a0a]">
      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#f5c518]/10 border border-[#f5c518]/20 rounded-full text-xs text-[#92400e] dark:text-[#f5c518] mb-5">
            FAQ
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-[#303841] dark:text-white">
            Common Questions
          </h2>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-2"
        >
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.05 }}
                className={`border rounded-xl overflow-hidden transition-colors duration-300 ${
                  isOpen
                    ? "border-[#f5c518]/25 bg-[#EEEEEE] dark:bg-[#303841]"
                    : "border-[#e4e4e7] dark:border-[#445060] bg-[#F6F6F6] dark:bg-[#303841] hover:border-[#d4d4d8] dark:hover:border-[#2a2a2a]"
                }`}
              >
                <button
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left group"
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span
                    className={`text-sm font-semibold transition-colors duration-200 ${
                      isOpen ? "text-[#303841] dark:text-white" : "text-[#303841] dark:text-[#C8D2D8] group-hover:text-[#303841] dark:group-hover:text-white"
                    }`}
                  >
                    {faq.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="shrink-0 text-[#f5c518] inline-flex"
                  >
                    <Plus size={15} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-sm text-[#3A4750] dark:text-[#A0B0BA] leading-relaxed border-t border-[#e4e4e7] dark:border-[#3A4750] pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
