import Link from "next/link";
import { ArrowRight } from "lucide-react";

const solutions = [
  {
    icon: "🩺",
    title: "Medical Coding",
    description:
      "Certified coders for surgical, procedural, and diagnostic coding with 99.7% accuracy across all specialties.",
    tags: ["ICD-10", "CPT", "HCC"],
    href: "/solutions/medical-coding",
  },
  {
    icon: "💳",
    title: "Billing Solutions",
    description:
      "End-to-end claims processing, eligibility verification, and denial management to maximize first-pass rates.",
    tags: ["Claims", "Eligibility", "Denials"],
    href: "/solutions/billing",
  },
  {
    icon: "🔍",
    title: "Auditing Solutions",
    description:
      "Proactive compliance monitoring and revenue gap identification before issues become costly write-offs.",
    tags: ["Compliance", "Risk", "RAC"],
    href: "/solutions/auditing",
  },
  {
    icon: "📋",
    title: "Clinical Documentation Improvement",
    description:
      "Improve documentation quality at the point of care to support accurate coding and optimal reimbursement.",
    tags: ["CDI", "Quality", "DRG"],
    href: "/solutions/cdi",
  },
  {
    icon: "📊",
    title: "Risk Adjustment & HCC",
    description:
      "Capture every risk factor accurately to maximize reimbursement under value-based and capitated contracts.",
    tags: ["HCC", "RAF", "Value-Based"],
    href: "/solutions/risk-adjustment",
  },
  {
    icon: "📈",
    title: "RCM Analytics Dashboard",
    description:
      "Real-time visibility into your financial performance with actionable KPIs, trend analysis, and payer benchmarks.",
    tags: ["Real-time", "KPIs", "Reporting"],
    href: "/solutions/analytics",
  },
];

export default function Solutions() {
  return (
    <section className="py-28 bg-white dark:bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#f5c518]/10 border border-[#f5c518]/20 rounded-full text-xs text-[#92400e] dark:text-[#f5c518] mb-5">
            Solutions Suite
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-[#303841] dark:text-white mb-4 leading-tight">
            Your Challenges,
            <br />
            <span className="text-[#f5c518]">Our Expertise.</span>
          </h2>
          <p className="text-[#3A4750] dark:text-[#B0BFC8] text-lg">
            Purpose-built RCM solutions that address every pain point in your revenue cycle — from coding accuracy to collections velocity.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {solutions.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              className="group relative p-6 bg-[#EEEEEE] dark:bg-[#303841] border border-[#D4D4D4] dark:border-[#3A4750] rounded-xl
                         hover:border-[#f5c518]/50 dark:hover:border-[#f5c518]/30
                         hover:-translate-y-1.5 hover:shadow-lg dark:hover:shadow-none
                         transition-all duration-300 hover:bg-white dark:hover:bg-[#3A4750]
                         shadow-sm dark:shadow-none"
            >
              {/* Icon */}
              <div className="w-10 h-10 rounded-lg bg-[#f0f0f0] dark:bg-[#3A4750] flex items-center justify-center text-xl mb-4 group-hover:bg-[#f5c518]/10 transition-colors">
                {s.icon}
              </div>

              <h3 className="text-base font-bold text-[#303841] dark:text-white mb-2 group-hover:text-[#f5c518] transition-colors">
                {s.title}
              </h3>
              <p className="text-sm text-[#3A4750] dark:text-[#8EA0AA] leading-relaxed mb-4">
                {s.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {s.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 bg-[#f0f0f0] dark:bg-[#3A4750] rounded text-xs text-[#3A4750] dark:text-[#7A8E98]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Arrow */}
              <div className="flex items-center gap-1 text-xs text-[#607882] dark:text-[#667880] group-hover:text-[#f5c518] transition-colors">
                Learn more
                <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
