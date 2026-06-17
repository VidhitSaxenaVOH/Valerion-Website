"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "What is healthcare revenue cycle management (RCM) outsourcing?",
    a: "Healthcare RCM outsourcing means partnering with an external company to manage the financial processes tied to patient care — including medical coding, billing, claims submission, denial management, and payment posting. Rather than maintaining a fully in-house team, healthcare organizations outsource these functions to specialists who bring certified expertise, scalable capacity, and operational efficiency. The goal is to protect revenue, reduce administrative burden, and ensure compliance across the entire billing lifecycle.",
  },
  {
    q: "What types of healthcare organizations can benefit from RCM outsourcing?",
    a: "RCM outsourcing benefits a wide range of healthcare organizations — from large hospital systems and multi-specialty physician groups to independent clinics, provider offices, and critical access or rural health facilities. Any organization dealing with coding complexity, staffing constraints, denial rates, or billing inefficiencies can improve performance through the right outsourcing partnership.",
  },
  {
    q: "How does outsourcing medical coding reduce claim denials?",
    a: "Certified medical coders bring specialized knowledge of ICD-10, CPT, and payer-specific requirements that reduce the likelihood of coding errors at the source. Regular audits, real-time accuracy checks, and proactive denial prevention processes help catch issues before claims are submitted — resulting in fewer rejections and faster reimbursements.",
  },
  {
    q: "What is the difference between onshore and offshore RCM outsourcing?",
    a: "Onshore outsourcing uses domestic specialists who provide consultative expertise, direct client communication, and high-touch service. Offshore outsourcing leverages global teams to optimize workflows and reduce operational costs. An integrated model — like Valerion Health's — combines both, giving healthcare organizations the benefits of local expertise and cost efficiency without sacrificing quality or responsiveness.",
  },
  {
    q: "How does Valerion Health ensure HIPAA compliance and patient data security?",
    a: "Valerion Health is fully HIPAA compliant and ISO 27001 certified. Specific data privacy and security measures are in place across all operations to ensure the confidentiality, integrity, and protection of patient health information. These standards apply to both onshore and offshore delivery teams.",
  },
  {
    q: "What turnaround times can I expect for medical coding and data management services?",
    a: "For electronic data management, Valerion Health delivers over 98% accuracy with a 24-hour turnaround on patient data access. Coding and billing turnaround times are calibrated to each client's operational requirements and are defined as part of the engagement setup.",
  },
  {
    q: "How do I know if outsourcing RCM is more cost-effective than hiring in-house staff?",
    a: "Building an in-house RCM team requires recruiting, training, and retaining certified coders, auditors, and billing specialists — a process that is both expensive and time-intensive, particularly given current domestic staffing challenges. Outsourcing eliminates those costs while providing immediate access to experienced, credentialed professionals. It also reduces cost-to-collect and improves financial performance across the revenue cycle.",
  },
  {
    q: "What credentials do Valerion Health's medical coders hold?",
    a: "All of Valerion Health's medical coders are certified through AAPC (American Association of Professional Coders), AHIMA (American Health Information Management Association), or ACDIS (Association of Clinical Documentation Integrity Specialists). As a standard practice, we work with coders who have a minimum of three years of coding experience and a verified track record.",
  },
  {
    q: "Can Valerion Health integrate with my existing EMR or practice management system?",
    a: "Yes. Valerion Health's RCM analytics dashboard is designed to integrate with your existing EMR, providing daily updates on charges, payments, denials, adjustments, and A/R without requiring you to replace your current technology stack.",
  },
  {
    q: "What is Clinical Documentation Improvement (CDI) and why does it matter?",
    a: "CDI is the process of ensuring that clinical documentation accurately reflects the care a patient received — and that it supports appropriate billing and compliance. Gaps between clinical notes and coded claims can result in underpayment, audit risk, and poor quality reporting. A CDI program closes those gaps to protect revenue and ensure documentation integrity.",
  },
  {
    q: "How quickly can Valerion Health get started with my organization?",
    a: "Once you reach out, someone from the Valerion Health team will connect with you within 48 hours to begin the discovery process. Implementation timelines vary based on the scope of services, but solutions are designed to be easy to adopt with minimal disruption to your existing operations.",
  },
  {
    q: "What factors should I evaluate when choosing a healthcare outsourcing partner?",
    a: "Key factors include: relevant healthcare expertise and certifications, the provider's track record with similar organizations, turnaround time commitments, reporting transparency, compliance credentials (HIPAA, ISO), the ability to offer both onshore and offshore delivery, and a demonstrated willingness to tailor solutions to your specific needs rather than applying a generic model.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-16 bg-[#F5F5F5] dark:bg-[#3A4750]">
      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FFC717]/10 border border-[#FFC717]/20 rounded-full text-xs text-[#303841] dark:text-[#FFC717] mb-5">
            Frequently Asked Questions
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-[#303841] dark:text-[#EEEEEE]">
            Common Questions About
            <br />
            <span className="text-[#FFC717]">Healthcare Outsourcing</span>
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
                transition={{ duration: 0.4, delay: 0.1 + i * 0.04 }}
                className={`border rounded-xl overflow-hidden transition-colors duration-300 ${
                  isOpen
                    ? "border-[#FFC717]/25 bg-white dark:bg-[#303841]"
                    : "border-[#E4E4E4] dark:border-[#445060] bg-white dark:bg-[#445060] hover:border-[#D4D4D4] dark:hover:border-[#556070]"
                }`}
              >
                <button
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left group"
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span
                    className={`text-sm font-semibold transition-colors duration-200 ${
                      isOpen
                        ? "text-[#303841] dark:text-[#EEEEEE]"
                        : "text-[#303841] dark:text-[#C8D2D8] group-hover:text-[#303841] dark:group-hover:text-[#EEEEEE]"
                    }`}
                  >
                    {faq.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="shrink-0 text-[#FFC717] inline-flex"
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
                      <div className="px-6 pb-6 text-sm text-[#3A4750] dark:text-[#A0B0BA] leading-relaxed border-t border-[#E4E4E4] dark:border-[#3A4750] pt-4">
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
