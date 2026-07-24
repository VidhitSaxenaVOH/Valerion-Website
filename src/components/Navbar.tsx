"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Menu, X, ChevronDown, Sun, Moon, ArrowRight,
  Sparkles, Database, Code2, FileCheck, ShieldCheck, FileText, TrendingUp, BarChart3,
  DollarSign, Stethoscope, Users, Building, Building2,
  ClipboardCheck, Zap,
  BookOpen, Calculator, GraduationCap, Star,
  Info, Users2, Award, Briefcase, Heart, Newspaper,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./ThemeProvider";

/* Brand logo (per-theme) — sourced from the landing page */
const LOGO_LIGHT = "https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1784035968322%3A0.368070313513583.png";
const LOGO_DARK  = "https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1784033234719%3A0.4788670856336841.png";

/* ── Solutions (what we do) ── */
const solutions = [
  { label: "NextCode.Ai",           description: "AI-powered medical coding engine",        icon: Sparkles,    href: "/solutions/nextcode-ai",     badge: "AI"  },
  { label: "EDM",                   description: "Electronic Data Management",              icon: Database,    href: "/solutions/edm",             badge: "New" },
  { label: "Medical Coding",        description: "ICD-10, CPT & HCC · 30+ specialties",     icon: Code2,       href: "/solutions/medical-coding",  badge: null  },
  { label: "Billing Solutions",     description: "Claims processing & denial mgmt",         icon: FileCheck,   href: "/solutions/billing",         badge: null  },
  { label: "Auditing Solutions",    description: "Compliance audits & accuracy reviews",    icon: ShieldCheck, href: "/solutions/auditing",        badge: null  },
  { label: "Clinical Documentation",description: "CDI programs · documentation gaps",       icon: FileText,    href: "/solutions/cdi",             badge: null  },
  { label: "Risk Adjustment & HCC", description: "HCC coding & risk score optimization",    icon: TrendingUp,  href: "/solutions/risk-adjustment", badge: null  },
  { label: "RCM Analytics",         description: "Real-time KPI dashboards & A/R",          icon: BarChart3,   href: "/solutions/analytics",       badge: null  },
];

/* ── Who We Serve — By Organization ── */
const byOrg = [
  { tier: "T1", label: "Health Systems & Hospitals",         href: "/who-we-serve/health-systems",   icon: Building2   },
  { tier: "T2", label: "Physician Groups & Medical Practices", href: "/who-we-serve/physician-groups", icon: Users     },
  { tier: "T3", label: "Ambulatory & Outpatient Organizations", href: "/who-we-serve/ambulatory",     icon: Building    },
  { tier: "T4", label: "Specialty Practices",                href: "/who-we-serve/specialty",        icon: Stethoscope },
];

/* ── Who We Serve — By Focus Areas ── */
const byFocus = [
  { label: "Quality Focus",          icon: ClipboardCheck, href: "/who-we-serve/quality"          },
  { label: "Productivity Focus",     icon: Zap,            href: "/who-we-serve/productivity"     },
  { label: "Compliance Focus",       icon: ShieldCheck,    href: "/who-we-serve/compliance"       },
  { label: "Revenue Recovery Focus", icon: DollarSign,     href: "/who-we-serve/revenue-recovery" },
];

/* ── Resources — Tools & Content ── */
const resourcesTools = [
  { label: "2026 CPT/ICD-10 Codes",  description: "Updated code sets & mapping guides",  icon: BookOpen,       badge: "New for 2026", href: "/resources/cpt-icd10-2026"        },
  { label: "Coding Accuracy Sample", description: "A real accuracy report from our coders", icon: ClipboardCheck, badge: null,        href: "/resources/coding-accuracy-sample" },
  { label: "Glossary & Education",   description: "RCM terminology & coding guides",     icon: GraduationCap,  badge: null,           href: "/resources/glossary"               },
  { label: "Revenue Leak Calculator",description: "See how much revenue you're losing",  icon: Calculator,     badge: "Popular",      href: "/resources/revenue-leak-calculator" },
];

/* ── Resources — Social Proof ── */
const socialProof = [
  { label: "Client Testimonials", description: "What our clients say",        icon: Star,     href: "/resources/testimonials" },
  { label: "Case Studies",        description: "Real outcomes we've delivered", icon: FileText, href: "/resources/case-studies" },
];

/* ── Company ── */
const company = [
  { label: "About",        description: "Our story, mission, and team",                icon: Info,      href: "/company/about"       },
  { label: "Leadership",   description: "The leaders driving our vision",              icon: Users2,    href: "/company/leadership"  },
  { label: "Certificates", description: "Our compliance & security credentials",       icon: Award,     href: "/company/certificates" },
  { label: "Careers",      description: "Join a team redefining RCM",                  icon: Briefcase, href: "/company/careers"     },
  { label: "Culture",      description: "How we work and what we value",               icon: Heart,     href: "/company/culture"     },
  { label: "Company News", description: "Announcements, partnerships & press",         icon: Newspaper, href: "/company/news"        },
];

type MenuKey = "solutions" | "whoweserve" | "resources" | "company" | null;

const triggers: { key: Exclude<MenuKey, null>; label: string }[] = [
  { key: "solutions",  label: "Solutions" },
  { key: "whoweserve", label: "Who We Serve" },
  { key: "resources",  label: "Resources" },
  { key: "company",    label: "Company" },
];

export default function Navbar({ onDark = false }: { onDark?: boolean }) {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openMenu  = (key: MenuKey) => { if (closeTimer.current) clearTimeout(closeTimer.current); setActiveMenu(key); };
  const closeMenu = () => { closeTimer.current = setTimeout(() => setActiveMenu(null), 130); };

  // On a dark hero the transparent bar needs light content; once scrolled it goes solid, so revert.
  const light = onDark && !scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 dark:bg-[#2C353D]/95 backdrop-blur-md border-b border-[#e4e4e7] dark:border-[#445060] shadow-[0_1px_12px_rgba(0,0,0,0.06)] dark:shadow-[0_1px_12px_rgba(0,0,0,0.3)]"
          : "bg-transparent"
      }`}
    >
      {/* ── Nav bar ── */}
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0" aria-label="Valerion Health — Home">
          {light ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={LOGO_DARK} alt="Valerion Health" width={160} height={32} className="h-8 w-auto object-contain" draggable={false} />
          ) : (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={LOGO_LIGHT} alt="Valerion Health" width={160} height={32} className="h-8 w-auto object-contain block dark:hidden" draggable={false} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={LOGO_DARK} alt="" aria-hidden="true" width={160} height={32} className="h-8 w-auto object-contain hidden dark:block" draggable={false} />
            </>
          )}
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {triggers.map((t) => (
            <div key={t.key} onMouseEnter={() => openMenu(t.key)} onMouseLeave={closeMenu}>
              <button className={`flex items-center gap-1 px-4 py-2 text-sm transition-colors ${activeMenu === t.key ? (light ? "text-white" : "text-[#303841] dark:text-white") : (light ? "text-white/85 hover:text-white" : "text-[#3A4750] dark:text-[#B0BFC8] hover:text-[#303841] dark:hover:text-white")}`}>
                {t.label}
                <motion.span animate={{ rotate: activeMenu === t.key ? 180 : 0 }} transition={{ duration: 0.2 }} className="inline-flex">
                  <ChevronDown size={14} />
                </motion.span>
              </button>
            </div>
          ))}

          <Link href="/contact" className={`px-4 py-2 text-sm transition-colors ${light ? "text-white/85 hover:text-white" : "text-[#3A4750] dark:text-[#B0BFC8] hover:text-[#303841] dark:hover:text-white"}`}>
            Contact Us
          </Link>
        </div>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-3">
          <button onClick={toggle} aria-label="Toggle theme" className={`p-2 rounded-lg border transition-all duration-200 ${light ? "border-white/30 text-white hover:border-[#FFC717]/60 hover:text-[#FFC717]" : "border-[#e4e4e7] dark:border-[#445060] text-[#3A4750] dark:text-[#A0B0BA] hover:border-[#FFC717]/50 hover:text-[#FFC717]"}`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={theme} initial={{ opacity: 0, rotate: -90, scale: 0.8 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={{ opacity: 0, rotate: 90, scale: 0.8 }} transition={{ duration: 0.18 }} className="inline-flex">
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </motion.span>
            </AnimatePresence>
          </button>
          <Link href="/contact#demo" className="px-5 py-2 bg-[#FFC717] text-black text-sm font-bold rounded-lg hover:bg-[#e0b010] transition-colors">
            Get Started For Free
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-2">
          <button onClick={toggle} aria-label="Toggle theme" className={`p-2 rounded-lg border transition-colors ${light ? "border-white/30 text-white hover:text-[#FFC717]" : "border-[#e4e4e7] dark:border-[#445060] text-[#3A4750] dark:text-[#A0B0BA] hover:text-[#FFC717]"}`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={theme} initial={{ opacity: 0, rotate: -90, scale: 0.8 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={{ opacity: 0, rotate: 90, scale: 0.8 }} transition={{ duration: 0.18 }} className="inline-flex">
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </motion.span>
            </AnimatePresence>
          </button>
          <button className={`p-1 ${light ? "text-white" : "text-[#303841] dark:text-white"}`} onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={mobileOpen ? "close" : "open"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }} className="inline-flex">
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* ══ SOLUTIONS mega menu ══ */}
      <AnimatePresence>
        {activeMenu === "solutions" && (
          <motion.div
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.17, ease: "easeOut" }}
            className="absolute top-full left-0 right-0 bg-white dark:bg-[#2C353D] border-b border-[#E4E4E4] dark:border-[#445060] shadow-2xl"
            onMouseEnter={() => openMenu("solutions")} onMouseLeave={closeMenu}
          >
            <div className="max-w-7xl mx-auto px-6 py-8">
              <div className="grid grid-cols-[1fr_260px] gap-10">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#607882] dark:text-[#556070] mb-4">What We Do</p>
                  <div className="grid grid-cols-2 gap-1">
                    {solutions.map((s) => (
                      <Link key={s.href} href={s.href} onClick={() => setActiveMenu(null)}
                        className="group flex items-start gap-3 p-3 rounded-xl hover:bg-[#F5F5F5] dark:hover:bg-[#3A4750] transition-colors duration-150"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#FFC717]/10 border border-[#FFC717]/15 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#FFC717]/18 transition-colors">
                          <s.icon size={14} className="text-[#FFC717]" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 leading-snug">
                            <span className="text-sm font-semibold text-[#303841] dark:text-[#EEEEEE] group-hover:text-[#FFC717] transition-colors">{s.label}</span>
                            {s.badge && (
                              <span className="shrink-0 text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-[#FFC717]/15 text-[#FFC717] border border-[#FFC717]/20">{s.badge}</span>
                            )}
                          </div>
                          <div className="text-xs text-[#607882] dark:text-[#7A8E98] mt-0.5 leading-relaxed">{s.description}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-[#F0F0F0] dark:border-[#3A4750]">
                    <Link href="/solutions" onClick={() => setActiveMenu(null)} className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#607882] dark:text-[#7A8E98] hover:text-[#FFC717] dark:hover:text-[#FFC717] transition-colors group">
                      View all solutions <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>

                {/* Featured card */}
                <div className="flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#607882] dark:text-[#556070] mb-4">Why Valerion</p>
                    <div className="flex flex-col gap-3 text-sm">
                      {["99.7% coding accuracy guaranteed", "24-hr turnaround on all submissions", "HIPAA, ISO 27001 & SOC 2 certified", "No long-term contract required"].map((f) => (
                        <div key={f} className="flex items-center gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FFC717] shrink-0" />
                          <span className="text-[#3A4750] dark:text-[#B0BFC8]">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-6 p-4 rounded-xl bg-[#FFC717]/8 border border-[#FFC717]/20 dark:bg-[#FFC717]/5">
                    <div className="text-[9px] font-bold uppercase tracking-widest text-[#FFC717] mb-1.5">New</div>
                    <div className="text-sm font-bold text-[#303841] dark:text-white leading-snug mb-1">Meet NextCode.Ai</div>
                    <div className="text-xs text-[#607882] dark:text-[#7A8E98] leading-relaxed mb-3">Our AI coding engine reads clinical docs and predicts codes — with reasoning attached.</div>
                    <Link href="/solutions/nextcode-ai" onClick={() => setActiveMenu(null)} className="inline-flex items-center gap-1 text-xs font-bold text-[#FFC717] hover:gap-2 transition-all group">
                      Explore <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ══ WHO WE SERVE mega menu ══ */}
      <AnimatePresence>
        {activeMenu === "whoweserve" && (
          <motion.div
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.17, ease: "easeOut" }}
            className="absolute top-full left-0 right-0 bg-white dark:bg-[#2C353D] border-b border-[#E4E4E4] dark:border-[#445060] shadow-2xl"
            onMouseEnter={() => openMenu("whoweserve")} onMouseLeave={closeMenu}
          >
            <div className="max-w-7xl mx-auto px-6 py-8">
              <div className="grid grid-cols-[1fr_1fr_280px] gap-10">

                {/* By Organization */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#607882] dark:text-[#556070] mb-4">By Organization</p>
                  <div className="flex flex-col gap-1.5">
                    {byOrg.map((o) => (
                      <Link key={o.href} href={o.href} onClick={() => setActiveMenu(null)}
                        className="group flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#F5F5F5] dark:hover:bg-[#3A4750] transition-colors duration-150"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#303841] dark:bg-[#445060] flex items-center justify-center shrink-0 group-hover:bg-[#FFC717] transition-colors">
                          <span className="text-[10px] font-black text-[#FFC717] group-hover:text-[#303841] transition-colors">{o.tier}</span>
                        </div>
                        <span className="text-sm font-semibold text-[#303841] dark:text-[#EEEEEE] group-hover:text-[#FFC717] transition-colors leading-snug">{o.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* By Focus Areas */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#607882] dark:text-[#556070] mb-4">By Focus Areas</p>
                  <div className="flex flex-col gap-1.5">
                    {byFocus.map((f) => (
                      <Link key={f.href} href={f.href} onClick={() => setActiveMenu(null)}
                        className="group flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#F5F5F5] dark:hover:bg-[#3A4750] transition-colors duration-150"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#FFC717]/10 border border-[#FFC717]/15 flex items-center justify-center shrink-0 group-hover:bg-[#FFC717]/18 transition-colors">
                          <f.icon size={14} className="text-[#FFC717]" />
                        </div>
                        <span className="text-sm font-semibold text-[#303841] dark:text-[#EEEEEE] group-hover:text-[#FFC717] transition-colors leading-snug">{f.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Featured card */}
                <div className="flex flex-col justify-center">
                  <div className="p-5 rounded-xl bg-[#FFC717]/8 border border-[#FFC717]/20 dark:bg-[#FFC717]/5">
                    <div className="text-[9px] font-bold uppercase tracking-widest text-[#FFC717] mb-1.5">Not Sure Where You Fit?</div>
                    <div className="text-sm font-bold text-[#303841] dark:text-white leading-snug mb-1.5">Every model, tailored to you</div>
                    <div className="text-xs text-[#607882] dark:text-[#7A8E98] leading-relaxed mb-3">Tell us about your organization and we&apos;ll map the right coding, delivery, and technology mix to your goals.</div>
                    <Link href="/contact" onClick={() => setActiveMenu(null)} className="inline-flex items-center gap-1 text-xs font-bold text-[#FFC717] hover:gap-2 transition-all group">
                      Talk to an expert <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ══ RESOURCES mega menu ══ */}
      <AnimatePresence>
        {activeMenu === "resources" && (
          <motion.div
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.17, ease: "easeOut" }}
            className="absolute top-full left-0 right-0 bg-white dark:bg-[#2C353D] border-b border-[#E4E4E4] dark:border-[#445060] shadow-2xl"
            onMouseEnter={() => openMenu("resources")} onMouseLeave={closeMenu}
          >
            <div className="max-w-7xl mx-auto px-6 py-8">
              <div className="grid grid-cols-[1fr_280px] gap-10">

                {/* Tools & Content */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#607882] dark:text-[#556070] mb-4">Tools &amp; Content</p>
                  <div className="grid grid-cols-2 gap-1">
                    {resourcesTools.map((r) => (
                      <Link key={r.href} href={r.href} onClick={() => setActiveMenu(null)}
                        className="group flex items-start gap-3 p-3 rounded-xl hover:bg-[#F5F5F5] dark:hover:bg-[#3A4750] transition-colors duration-150"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#FFC717]/10 border border-[#FFC717]/15 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#FFC717]/18 transition-colors">
                          <r.icon size={14} className="text-[#FFC717]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className="text-sm font-semibold text-[#303841] dark:text-[#EEEEEE] group-hover:text-[#FFC717] transition-colors leading-snug">{r.label}</span>
                            {r.badge && (
                              <span className="shrink-0 text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-[#FFC717]/15 text-[#FFC717] border border-[#FFC717]/20">{r.badge}</span>
                            )}
                          </div>
                          <div className="text-xs text-[#607882] dark:text-[#7A8E98] leading-relaxed">{r.description}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Social Proof */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#607882] dark:text-[#556070] mb-4">Social Proof</p>
                  <div className="flex flex-col gap-1">
                    {socialProof.map((r) => (
                      <Link key={r.href} href={r.href} onClick={() => setActiveMenu(null)}
                        className="group flex items-start gap-3 p-3 rounded-xl hover:bg-[#F5F5F5] dark:hover:bg-[#3A4750] transition-colors duration-150"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#FFC717]/10 border border-[#FFC717]/15 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#FFC717]/18 transition-colors">
                          <r.icon size={14} className="text-[#FFC717]" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-[#303841] dark:text-[#EEEEEE] group-hover:text-[#FFC717] transition-colors leading-snug">{r.label}</div>
                          <div className="text-xs text-[#607882] dark:text-[#7A8E98] mt-0.5 leading-relaxed">{r.description}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-4 p-4 rounded-xl border border-[#FFC717]/25 bg-[#FFC717]/5 dark:bg-[#FFC717]/4">
                    <div className="text-[9px] font-bold uppercase tracking-widest text-[#FFC717] mb-2">New for 2026</div>
                    <div className="text-sm font-bold text-[#303841] dark:text-white mb-1.5 leading-snug">2026 CPT &amp; ICD-10 Updates</div>
                    <div className="text-xs text-[#607882] dark:text-[#7A8E98] leading-relaxed mb-3">Stay compliant with the latest CMS code changes — download the reference guide.</div>
                    <Link href="/resources/cpt-icd10-2026" onClick={() => setActiveMenu(null)} className="inline-flex items-center gap-1 text-xs font-bold text-[#FFC717] hover:gap-2 transition-all group">
                      Download free <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ══ COMPANY mega menu ══ */}
      <AnimatePresence>
        {activeMenu === "company" && (
          <motion.div
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.17, ease: "easeOut" }}
            className="absolute top-full left-0 right-0 bg-white dark:bg-[#2C353D] border-b border-[#E4E4E4] dark:border-[#445060] shadow-2xl"
            onMouseEnter={() => openMenu("company")} onMouseLeave={closeMenu}
          >
            <div className="max-w-7xl mx-auto px-6 py-8">
              <div className="grid grid-cols-[1fr_260px] gap-10">

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#607882] dark:text-[#556070] mb-4">Who We Are</p>
                  <div className="grid grid-cols-2 gap-1">
                    {company.map((c) => (
                      <Link key={c.href} href={c.href} onClick={() => setActiveMenu(null)}
                        className="group flex items-start gap-3 p-3 rounded-xl hover:bg-[#F5F5F5] dark:hover:bg-[#3A4750] transition-colors duration-150"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#FFC717]/10 border border-[#FFC717]/15 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#FFC717]/18 transition-colors">
                          <c.icon size={14} className="text-[#FFC717]" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-[#303841] dark:text-[#EEEEEE] group-hover:text-[#FFC717] transition-colors leading-snug">{c.label}</div>
                          <div className="text-xs text-[#607882] dark:text-[#7A8E98] mt-0.5 leading-relaxed">{c.description}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Featured card */}
                <div className="flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#607882] dark:text-[#556070] mb-4">We&apos;re Hiring</p>
                    <div className="p-4 rounded-xl bg-[#FFC717]/8 border border-[#FFC717]/20 dark:bg-[#FFC717]/5">
                      <div className="text-[9px] font-bold uppercase tracking-widest text-[#FFC717] mb-1.5">Join the Team</div>
                      <div className="text-sm font-bold text-[#303841] dark:text-white leading-snug mb-1">Build the Future of RCM</div>
                      <div className="text-xs text-[#607882] dark:text-[#7A8E98] leading-relaxed mb-3">We&apos;re growing fast. Come work with a team redefining how healthcare manages revenue.</div>
                      <Link href="/company/careers" onClick={() => setActiveMenu(null)} className="inline-flex items-center gap-1 text-xs font-bold text-[#FFC717] hover:gap-2 transition-all group">
                        View open roles <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    </div>
                  </div>
                  <div className="mt-4 p-4 rounded-xl border border-[#E4E4E4] dark:border-[#3A4750] bg-[#F5F5F5] dark:bg-[#303841]">
                    <div className="text-[9px] font-bold uppercase tracking-widest text-[#607882] dark:text-[#556070] mb-1.5">Recent News</div>
                    <div className="text-sm font-bold text-[#303841] dark:text-white mb-1 leading-snug">Valerion Launches NextCode.Ai</div>
                    <div className="text-xs text-[#607882] dark:text-[#7A8E98] leading-relaxed mb-3">Our AI-assisted coding engine is now available for health systems and physician groups.</div>
                    <Link href="/company/news" onClick={() => setActiveMenu(null)} className="inline-flex items-center gap-1 text-xs font-bold text-[#303841] dark:text-[#EEEEEE] hover:text-[#FFC717] dark:hover:text-[#FFC717] hover:gap-2 transition-all group">
                      Read more <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Mobile menu ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden bg-white dark:bg-[#2C353D] border-t border-[#e4e4e7] dark:border-[#445060] overflow-hidden max-h-[80vh] overflow-y-auto"
          >
            <div className="px-6 py-4 flex flex-col gap-1">

              {/* Mobile Solutions */}
              <div className="py-3 border-b border-[#f0f0f0] dark:border-[#3A4750]">
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#607882] dark:text-[#556070] mb-3">Solutions</div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                  {solutions.map((s) => (
                    <Link key={s.href} href={s.href} onClick={() => setMobileOpen(false)} className="flex items-center gap-2 py-1.5 group">
                      <s.icon size={12} className="text-[#FFC717]/70 shrink-0" />
                      <span className="text-xs text-[#3A4750] dark:text-[#B0BFC8] group-hover:text-[#FFC717] transition-colors">{s.label}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Mobile Who We Serve */}
              <div className="py-3 border-b border-[#f0f0f0] dark:border-[#3A4750]">
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#607882] dark:text-[#556070] mb-2">Who We Serve — By Organization</div>
                {byOrg.map((o) => (
                  <Link key={o.href} href={o.href} onClick={() => setMobileOpen(false)} className="flex items-center gap-2 py-1.5 group">
                    <span className="text-[9px] font-black text-[#FFC717]/70 w-5">{o.tier}</span>
                    <span className="text-xs text-[#3A4750] dark:text-[#B0BFC8] group-hover:text-[#FFC717] transition-colors">{o.label}</span>
                  </Link>
                ))}
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#607882] dark:text-[#556070] mt-3 mb-2">By Focus Areas</div>
                {byFocus.map((f) => (
                  <Link key={f.href} href={f.href} onClick={() => setMobileOpen(false)} className="flex items-center gap-2 py-1.5 group">
                    <f.icon size={12} className="text-[#FFC717]/70 shrink-0" />
                    <span className="text-xs text-[#3A4750] dark:text-[#B0BFC8] group-hover:text-[#FFC717] transition-colors">{f.label}</span>
                  </Link>
                ))}
              </div>

              {/* Mobile Resources */}
              <div className="py-3 border-b border-[#f0f0f0] dark:border-[#3A4750]">
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#607882] dark:text-[#556070] mb-2">Resources — Tools &amp; Content</div>
                {resourcesTools.map((r) => (
                  <Link key={r.href} href={r.href} onClick={() => setMobileOpen(false)} className="flex items-center gap-2 py-1.5 group">
                    <r.icon size={12} className="text-[#FFC717]/70 shrink-0" />
                    <span className="text-xs text-[#3A4750] dark:text-[#B0BFC8] group-hover:text-[#FFC717] transition-colors">{r.label}</span>
                    {r.badge && <span className="text-[9px] font-bold text-[#FFC717]/70">{r.badge}</span>}
                  </Link>
                ))}
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#607882] dark:text-[#556070] mt-3 mb-2">Social Proof</div>
                {socialProof.map((r) => (
                  <Link key={r.href} href={r.href} onClick={() => setMobileOpen(false)} className="flex items-center gap-2 py-1.5 group">
                    <r.icon size={12} className="text-[#FFC717]/70 shrink-0" />
                    <span className="text-xs text-[#3A4750] dark:text-[#B0BFC8] group-hover:text-[#FFC717] transition-colors">{r.label}</span>
                  </Link>
                ))}
              </div>

              {/* Mobile Company */}
              <div className="py-3 border-b border-[#f0f0f0] dark:border-[#3A4750]">
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#607882] dark:text-[#556070] mb-2">Company</div>
                {company.map((c) => (
                  <Link key={c.href} href={c.href} onClick={() => setMobileOpen(false)} className="flex items-center gap-2 py-1.5 group">
                    <c.icon size={12} className="text-[#FFC717]/70 shrink-0" />
                    <span className="text-xs text-[#3A4750] dark:text-[#B0BFC8] group-hover:text-[#FFC717] transition-colors">{c.label}</span>
                  </Link>
                ))}
              </div>

              <Link href="/contact" onClick={() => setMobileOpen(false)} className="text-sm text-[#3A4750] dark:text-[#B0BFC8] hover:text-[#303841] dark:hover:text-white py-2.5 transition-colors">Contact Us</Link>
              <Link href="/contact#demo" onClick={() => setMobileOpen(false)} className="mt-3 px-5 py-3 bg-[#FFC717] text-black text-sm font-bold rounded-lg text-center hover:bg-[#e0b010] transition-colors">Get Started For Free</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
