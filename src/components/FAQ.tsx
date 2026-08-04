"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SectionBadge from "./SectionBadge";

/* ── How Valerion works / the AI coding tool ── */
const valerionFaqs = [
  {
    q: "What is Valerion Health's AI medical coding tool and how does it work?",
    a: "Our AI coding engine reads clinical documentation — ED notes, labs, radiology reports, and discharge summaries — and predicts ICD-10, E&M, CPT, and modifier codes. Every prediction comes with the model's reasoning attached, including an MDM justification for E&M levels (complexity, diagnoses, data reviewed, and risk), so your coders can see exactly why a code was suggested instead of taking it on faith.",
  },
  {
    q: "How does the AI tool support our coding team rather than replace it?",
    a: "The tool is built around a review workflow, not automatic sign-off. For each predicted code, your coders can accept it, modify it, or reject it — the same day-to-day workflow they already use. When a code is modified, the coder selects a reason from a curated list (Specificity Not Achieved, Wrong Code Selection, MUE Edit Failure, and others), and that edit stays attached to the chart. The AI handles the first pass and shows its reasoning; your coders keep final judgment on every code.",
  },
  {
    q: "How does Valerion Health approach revenue cycle management differently than other companies?",
    a: "We tailor our approach to address your specific needs, whether it's maximizing reimbursements, lowering costs, or reducing time to payment. Our collective lived wisdom of two decades allows us to blend seasoned experience in traditional healthcare outsourcing solutions with data-driven insights — including AI-assisted coding — to develop the right solutions for your organization.",
  },
  {
    q: "Why should I trust your organization with my business?",
    a: "Our team has collectively spent more than 20 years working in the healthcare industry. Senior professionals from the healthcare sector work in tandem with certified coders and auditors. As a common practice, we work with coders who have at least three years of experience in addition to a proven track record.",
  },
  {
    q: "Can Valerion Health provide examples of successful outcomes it has achieved for other healthcare organizations?",
    a: "We've helped several organizations achieve their goals. Write to us and we'll be happy to send you some case studies showcasing the impact we've helped create.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-16 bg-[#FFB700] dark:bg-[#3A4750]">
      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12"
        >
          <SectionBadge variant="eyebrow" code="09" className="mb-5">Frequently Asked Questions</SectionBadge>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-none text-[#0f0f0f] dark:text-[#EEEEEE]">
            Common Questions,
            <br />
            <span className="">Answered Clearly.</span>
          </h2>
        </motion.div>

        {/* Subheading */}
        <div className="flex items-center gap-2.5 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" />
          <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#0f0f0f] dark:text-[#8EA0AA]">
            Common Questions About How Valerion Works
          </h3>
        </div>

        <div className="flex flex-col gap-2">
          {valerionFaqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className={`border rounded-xl overflow-hidden transition-colors duration-300 ${
                  isOpen
                    ? "border-[#FFB700]/25 bg-white/40 dark:bg-[#303841]"
                    : "border-[#000000] dark:border-[#445060] bg-white/20 dark:bg-[#445060] hover:border-[#D4D4D4] dark:hover:border-[#556070]"
                }`}
              >
                <button
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left group"
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span
                    className={`text-sm font-semibold transition-colors duration-200 ${
                      isOpen
                        ? "text-[#0f0f0f] dark:text-[#EEEEEE]"
                        : "text-[#0f0f0f] dark:text-[#C8D2D8] group-hover:text-[#0f0f0f] dark:group-hover:text-[#EEEEEE]"
                    }`}
                  >
                    {faq.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="shrink-0 text-[#0f0f0f] inline-flex"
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
                      <div className="px-6 pb-6 text-sm text-[#0f0f0f]/60 dark:text-[#A0B0BA] leading-relaxed border-t border-[#E4E4E4] dark:border-[#3A4750] pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
