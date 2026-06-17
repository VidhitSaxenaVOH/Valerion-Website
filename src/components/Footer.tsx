import Link from "next/link";
import { ExternalLink, Mail, ArrowRight } from "lucide-react";

const links = {
  Solutions: [
    { label: "Medical Coding", href: "/solutions/medical-coding" },
    { label: "Billing Solutions", href: "/solutions/billing" },
    { label: "Auditing Solutions", href: "/solutions/auditing" },
    { label: "CDI", href: "/solutions/cdi" },
    { label: "Risk Adjustment", href: "/solutions/risk-adjustment" },
    { label: "RCM Analytics", href: "/solutions/analytics" },
  ],
  Company: [
    { label: "Our Story", href: "/our-story" },
    { label: "Careers", href: "/careers" },
    { label: "Resources", href: "/resources" },
    { label: "Contact Us", href: "/contact" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "HIPAA Notice", href: "/hipaa" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-[#303841]">
      {/* ── Footer CTA band ── */}
      <div className="border-t border-[#E4E4E4] dark:border-[#445060] bg-[#EEEEEE] dark:bg-[#3A4750]">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-base font-bold text-[#303841] dark:text-[#EEEEEE] mb-1">
              Looking for a reliable healthcare outsourcing partner?
            </p>
            <p className="text-sm text-[#3A4750] dark:text-[#A0B0BA]">
              Valerion Health has been trusted by healthcare organizations for over 20 years. Let&apos;s talk.
            </p>
          </div>
          <Link
            href="/contact"
            className="group flex items-center gap-2 px-6 py-3 bg-[#FFC717] text-black font-bold text-sm rounded-lg
                       hover:bg-[#e0b010] transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] whitespace-nowrap shrink-0"
          >
            Get in Touch
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-[#f5c518] rounded-sm flex items-center justify-center">
                <span className="text-black font-black text-xs">V</span>
              </div>
              <span className="font-bold text-[#303841] dark:text-white text-base">
                valerion<span className="text-[#f5c518]">health</span>
              </span>
            </Link>
            <p className="text-sm text-[#3A4750] dark:text-[#7A8E98] leading-relaxed mb-5">
              Onshore Expertise, Offshore Efficiency. Protecting your revenue since 2004.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-[#f0f0f0] dark:bg-[#3A4750] rounded-md flex items-center justify-center text-[#3A4750] dark:text-[#A0B0BA] hover:text-[#FFC717] hover:bg-[#ebebeb] dark:hover:bg-[#445060] transition-colors"
              >
                <ExternalLink size={14} />
              </a>
              <a
                href="mailto:hello@valerionhealth.com"
                className="w-8 h-8 bg-[#f0f0f0] dark:bg-[#3A4750] rounded-md flex items-center justify-center text-[#3A4750] dark:text-[#A0B0BA] hover:text-[#FFC717] hover:bg-[#ebebeb] dark:hover:bg-[#445060] transition-colors"
              >
                <Mail size={14} />
              </a>
            </div>
          </div>

          {/* Nav groups */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <div className="text-xs font-semibold text-[#607882] dark:text-[#667880] uppercase tracking-widest mb-4">
                {group}
              </div>
              <ul className="flex flex-col gap-2.5">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-[#3A4750] dark:text-[#7A8E98] hover:text-[#303841] dark:hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#E4E4E4] dark:border-[#445060] mt-14 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#607882] dark:text-[#667880]">
            © {new Date().getFullYear()} Valerion Health. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-[#607882] dark:text-[#667880]">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f5c518] animate-pulse" />
              HIPAA Compliant
            </span>
            <span>·</span>
            <span>ISO 27001 Certified</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
