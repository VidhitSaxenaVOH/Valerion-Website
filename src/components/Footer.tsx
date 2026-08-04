import Link from "next/link";
import { ExternalLink, Mail, ArrowRight } from "lucide-react";

/* Brand logo (per-theme) — sourced from the landing page */
const LOGO_LIGHT = "https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1784035968322%3A0.368070313513583.png";
const LOGO_DARK  = "https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1784033234719%3A0.4788670856336841.png";

/* Kept in sync with the sitemap / Navbar */
const links = {
  Solutions: [
    { label: "NextCode.Ai", href: "/solutions/nextcode-ai" },
    { label: "EDM", href: "/solutions/edm" },
    { label: "Medical Coding", href: "/solutions/medical-coding" },
    { label: "Billing Solutions", href: "/solutions/billing" },
    { label: "Auditing Solutions", href: "/solutions/auditing" },
    { label: "Clinical Documentation", href: "/solutions/cdi" },
    { label: "Risk Adjustment & HCC", href: "/solutions/risk-adjustment" },
    { label: "RCM Analytics", href: "/solutions/analytics" },
  ],
  Company: [
    { label: "About", href: "/company/about" },
    { label: "Leadership", href: "/company/leadership" },
    { label: "Certificates", href: "/company/certificates" },
    { label: "Careers", href: "/company/careers" },
    { label: "Culture", href: "/company/culture" },
    { label: "Company News", href: "/company/news" },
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
    <footer className="bg-black dark:bg-[#303841]">
      {/* ── Footer CTA band ── */}
      <div className="border-t border-[#FFB700] dark:border-[#445060] bg-[#FFB700] dark:bg-[#3A4750]">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-2xl font-bold text-[#000000] dark:text-[#EEEEEE] mb-1" style={{ fontFamily: "var(--font-helvatica-neue)" }}>
              Looking for a reliable healthcare outsourcing partner ?
            </p>
            <p className="text-sm text-[#3A4750] dark:text-[#A0B0BA]" style={{ fontFamily: "var(--font-jost)" }}>
              Valerion Health has been trusted by healthcare organizations for over 20 years. Let&apos;s talk.
            </p>
          </div>
          <Link
            href="/contact"
            className="group flex items-center gap-2 px-6 py-3 bg-black text-[#FFB700] font-bold text-sm rounded-lg
                       hover:bg-white transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] whitespace-nowrap shrink-0"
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
            <Link href="/" className="flex items-center mb-4" aria-label="Valerion Health — Home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={LOGO_DARK} alt="Valerion Health" width={150} height={30} className="h-7 w-auto object-contain block dark:hidden" draggable={false} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={LOGO_DARK} alt="" aria-hidden="true" width={150} height={30} className="h-7 w-auto object-contain hidden dark:block" draggable={false} />
            </Link>
            <p className="text-sm  text-white dark:text-[#7A8E98] leading-relaxed mb-5">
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
              <div className="text-xs font-semibold text-white dark:text-[#667880] uppercase tracking-widest mb-4">
                {group}
              </div>
              <ul className="flex flex-col gap-2.5">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-white/70 dark:text-[#7A8E98] hover:text-[#303841] dark:hover:text-white transition-colors"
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
          <p className="text-sm text-white dark:text-[#667880]">
            © {new Date().getFullYear()} Valerion Health. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-white dark:text-[#667880]">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFC717] animate-pulse" />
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
