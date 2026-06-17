"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Menu, X, ChevronDown, Sun, Moon, ArrowRight,
  Code2, FileCheck, ShieldCheck, FileText, TrendingUp, BarChart3,
  DollarSign, ClipboardList, Stethoscope,
  MapPin, Users, Building, Building2,
  BookOpen, Calculator, ClipboardCheck, Search, GraduationCap,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./ThemeProvider";

/* ── Products (what we do) ── */
const products = [
  { label: "Medical Coding",        description: "Certified ICD-10, CPT & HCC coding across 30+ specialties", icon: Code2,        href: "/products/medical-coding"   },
  { label: "Billing Solutions",     description: "End-to-end claims processing & denial management",           icon: FileCheck,    href: "/products/billing"          },
  { label: "Auditing Solutions",    description: "Compliance audits & coding accuracy reviews",                icon: ShieldCheck,  href: "/products/auditing"         },
  { label: "Clinical Documentation",description: "CDI programs that close documentation gaps",                icon: FileText,     href: "/products/cdi"              },
  { label: "Risk Adjustment & HCC", description: "Accurate HCC coding & risk score optimization",             icon: TrendingUp,   href: "/products/risk-adjustment"  },
  { label: "RCM Analytics",         description: "Real-time KPI dashboards & A/R intelligence",               icon: BarChart3,    href: "/products/analytics"        },
];

/* ── Solutions — By Role ── */
const byRole = [
  {
    label: "Chief Financial Officers",
    description: "Maximize revenue capture, reduce cost-to-collect, and get real-time financial visibility",
    icon: DollarSign,
    href: "/solutions/cfo",
  },
  {
    label: "HIM Directors",
    description: "Drive coding accuracy, audit readiness, and compliant documentation across the enterprise",
    icon: ClipboardList,
    href: "/solutions/him",
  },
  {
    label: "Physician Practices",
    description: "Streamline billing workflows, reduce claim denials, and accelerate reimbursement cycles",
    icon: Stethoscope,
    href: "/solutions/physicians",
  },
];

/* ── Solutions — By Organisation ── */
const byOrg = [
  { tier: "T1", label: "Rural & Critical Access",  href: "/solutions/rural",          icon: MapPin    },
  { tier: "T2", label: "Private Group Practices",  href: "/solutions/group-practices", icon: Users     },
  { tier: "T3", label: "Regional Hospitals",       href: "/solutions/regional",        icon: Building  },
  { tier: "T4", label: "Enterprise Systems",       href: "/solutions/enterprise",      icon: Building2 },
];

/* ── Resources ── */
const resources = [
  {
    label: "2026 CPT/ICD-10 Codes",
    description: "Updated code sets and mapping guides for the 2026 fiscal year",
    icon: BookOpen,
    badge: "2026",
    href: "/resources/cpt-icd10-2026",
  },
  {
    label: "Revenue Leak Calculator",
    description: "Find out how much revenue your organization is losing to preventable denials",
    icon: Calculator,
    badge: "Free",
    href: "/resources/revenue-leak-calculator",
  },
  {
    label: "Coding Accuracy Sample",
    description: "See a real coding accuracy report from our certified coders",
    icon: ClipboardCheck,
    badge: "Free",
    href: "/resources/coding-accuracy-sample",
  },
  {
    label: "Free Revenue Leak Audit",
    description: "Request a complimentary audit of your billing and coding processes",
    icon: Search,
    badge: "Free",
    href: "/resources/free-audit",
  },
  {
    label: "Glossary & Education",
    description: "RCM terminology, coding guides, and healthcare billing education",
    icon: GraduationCap,
    badge: null,
    href: "/resources/glossary",
  },
];

type MenuKey = "products" | "solutions" | "resources" | null;

export default function Navbar() {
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
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 bg-[#f5c518] rounded-sm flex items-center justify-center">
            <span className="text-black font-black text-sm">V</span>
          </div>
          <span className="font-bold text-[#303841] dark:text-white text-lg tracking-tight">
            valerion<span className="text-[#f5c518]">health</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">

          {/* Products trigger */}
          <div onMouseEnter={() => openMenu("products")} onMouseLeave={closeMenu}>
            <button className={`flex items-center gap-1 px-4 py-2 text-sm transition-colors ${activeMenu === "products" ? "text-[#303841] dark:text-white" : "text-[#3A4750] dark:text-[#B0BFC8] hover:text-[#303841] dark:hover:text-white"}`}>
              Products
              <motion.span animate={{ rotate: activeMenu === "products" ? 180 : 0 }} transition={{ duration: 0.2 }} className="inline-flex">
                <ChevronDown size={14} />
              </motion.span>
            </button>
          </div>

          {/* Solutions trigger */}
          <div onMouseEnter={() => openMenu("solutions")} onMouseLeave={closeMenu}>
            <button className={`flex items-center gap-1 px-4 py-2 text-sm transition-colors ${activeMenu === "solutions" ? "text-[#303841] dark:text-white" : "text-[#3A4750] dark:text-[#B0BFC8] hover:text-[#303841] dark:hover:text-white"}`}>
              Solutions
              <motion.span animate={{ rotate: activeMenu === "solutions" ? 180 : 0 }} transition={{ duration: 0.2 }} className="inline-flex">
                <ChevronDown size={14} />
              </motion.span>
            </button>
          </div>

          {/* Resources trigger */}
          <div onMouseEnter={() => openMenu("resources")} onMouseLeave={closeMenu}>
            <button className={`flex items-center gap-1 px-4 py-2 text-sm transition-colors ${activeMenu === "resources" ? "text-[#303841] dark:text-white" : "text-[#3A4750] dark:text-[#B0BFC8] hover:text-[#303841] dark:hover:text-white"}`}>
              Resources
              <motion.span animate={{ rotate: activeMenu === "resources" ? 180 : 0 }} transition={{ duration: 0.2 }} className="inline-flex">
                <ChevronDown size={14} />
              </motion.span>
            </button>
          </div>

          <Link href="/pricing" className="px-4 py-2 text-sm text-[#3A4750] dark:text-[#B0BFC8] hover:text-[#303841] dark:hover:text-white transition-colors">
            Pricing
          </Link>
        </div>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/contact" className="px-4 py-2 text-sm text-[#3A4750] dark:text-[#B0BFC8] hover:text-[#303841] dark:hover:text-white transition-colors">
            Contact Us
          </Link>
          <button onClick={toggle} aria-label="Toggle theme" className="p-2 rounded-lg border border-[#e4e4e7] dark:border-[#445060] text-[#3A4750] dark:text-[#A0B0BA] hover:border-[#FFC717]/50 hover:text-[#FFC717] transition-all duration-200">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={theme} initial={{ opacity: 0, rotate: -90, scale: 0.8 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={{ opacity: 0, rotate: 90, scale: 0.8 }} transition={{ duration: 0.18 }} className="inline-flex">
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </motion.span>
            </AnimatePresence>
          </button>
          <Link href="/contact#demo" className="px-5 py-2 bg-[#f5c518] text-black text-sm font-bold rounded-lg hover:bg-[#e0b010] transition-colors">
            Get Started For Free
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-2">
          <button onClick={toggle} aria-label="Toggle theme" className="p-2 rounded-lg border border-[#e4e4e7] dark:border-[#445060] text-[#3A4750] dark:text-[#A0B0BA] hover:text-[#FFC717] transition-colors">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={theme} initial={{ opacity: 0, rotate: -90, scale: 0.8 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={{ opacity: 0, rotate: 90, scale: 0.8 }} transition={{ duration: 0.18 }} className="inline-flex">
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </motion.span>
            </AnimatePresence>
          </button>
          <button className="text-[#303841] dark:text-white p-1" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={mobileOpen ? "close" : "open"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }} className="inline-flex">
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* ══ PRODUCTS mega menu ══ */}
      <AnimatePresence>
        {activeMenu === "products" && (
          <motion.div
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.17, ease: "easeOut" }}
            className="absolute top-full left-0 right-0 bg-white dark:bg-[#2C353D] border-b border-[#E4E4E4] dark:border-[#445060] shadow-2xl"
            onMouseEnter={() => openMenu("products")} onMouseLeave={closeMenu}
          >
            <div className="max-w-7xl mx-auto px-6 py-8">
              <div className="grid grid-cols-[1fr_260px] gap-10">

                {/* Services grid */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#607882] dark:text-[#556070] mb-4">What We Do</p>
                  <div className="grid grid-cols-2 gap-1">
                    {products.map((p) => (
                      <Link key={p.href} href={p.href} onClick={() => setActiveMenu(null)}
                        className="group flex items-start gap-3 p-3 rounded-xl hover:bg-[#F5F5F5] dark:hover:bg-[#3A4750] transition-colors duration-150"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#FFC717]/10 border border-[#FFC717]/15 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#FFC717]/18 transition-colors">
                          <p.icon size={14} className="text-[#FFC717]" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-[#303841] dark:text-[#EEEEEE] group-hover:text-[#FFC717] transition-colors leading-snug">{p.label}</div>
                          <div className="text-xs text-[#607882] dark:text-[#7A8E98] mt-0.5 leading-relaxed">{p.description}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-[#F0F0F0] dark:border-[#3A4750]">
                    <Link href="/products" onClick={() => setActiveMenu(null)} className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#607882] dark:text-[#7A8E98] hover:text-[#FFC717] dark:hover:text-[#FFC717] transition-colors group">
                      View all products <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>

                {/* Featured card */}
                <div className="flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#607882] dark:text-[#556070] mb-4">Why Valerion</p>
                    <div className="flex flex-col gap-3 text-sm">
                      {["99.7% coding accuracy guaranteed", "24-hr turnaround on all submissions", "HIPAA & ISO 27001 certified", "No long-term contract required"].map((f) => (
                        <div key={f} className="flex items-center gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FFC717] shrink-0" />
                          <span className="text-[#3A4750] dark:text-[#B0BFC8]">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-6 p-4 rounded-xl bg-[#FFC717]/8 border border-[#FFC717]/20 dark:bg-[#FFC717]/5">
                    <div className="text-[9px] font-bold uppercase tracking-widest text-[#FFC717] mb-1.5">Free Tool</div>
                    <div className="text-sm font-bold text-[#303841] dark:text-white leading-snug mb-1">Revenue Leak Calculator</div>
                    <div className="text-xs text-[#607882] dark:text-[#7A8E98] leading-relaxed mb-3">Find out how much revenue you&apos;re losing to preventable denials.</div>
                    <Link href="/solutions" onClick={() => setActiveMenu(null)} className="inline-flex items-center gap-1 text-xs font-bold text-[#FFC717] hover:gap-2 transition-all group">
                      Try it free <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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
              <div className="grid grid-cols-[1fr_1px_1fr] gap-10">

                {/* By Role */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#607882] dark:text-[#556070] mb-4">By Role</p>
                  <div className="flex flex-col gap-1">
                    {byRole.map((r) => (
                      <Link key={r.href} href={r.href} onClick={() => setActiveMenu(null)}
                        className="group flex items-start gap-3 p-3 rounded-xl hover:bg-[#F5F5F5] dark:hover:bg-[#3A4750] transition-colors duration-150"
                      >
                        <div className="w-9 h-9 rounded-lg bg-[#FFC717]/10 border border-[#FFC717]/15 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#FFC717]/18 transition-colors">
                          <r.icon size={15} className="text-[#FFC717]" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-[#303841] dark:text-[#EEEEEE] group-hover:text-[#FFC717] transition-colors">{r.label}</div>
                          <div className="text-xs text-[#607882] dark:text-[#7A8E98] mt-0.5 leading-relaxed">{r.description}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Vertical divider */}
                <div className="bg-[#F0F0F0] dark:bg-[#3A4750]" />

                {/* By Organisation */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#607882] dark:text-[#556070] mb-4">By Organisation</p>
                  <div className="flex flex-col gap-2">
                    {byOrg.map((o) => (
                      <Link key={o.href} href={o.href} onClick={() => setActiveMenu(null)}
                        className="group flex items-center gap-3 p-3 rounded-xl hover:bg-[#F5F5F5] dark:hover:bg-[#3A4750] transition-colors duration-150"
                      >
                        {/* Tier badge */}
                        <div className="w-9 h-9 rounded-lg bg-[#303841] dark:bg-[#445060] flex items-center justify-center shrink-0 group-hover:bg-[#FFC717] transition-colors">
                          <span className="text-[10px] font-black text-[#FFC717] group-hover:text-[#303841] transition-colors">{o.tier}</span>
                        </div>
                        <div className="flex items-center gap-2 flex-1">
                          <o.icon size={13} className="text-[#A0B0BA] dark:text-[#556070] group-hover:text-[#FFC717] transition-colors shrink-0" />
                          <span className="text-sm font-semibold text-[#303841] dark:text-[#EEEEEE] group-hover:text-[#FFC717] transition-colors">{o.label}</span>
                        </div>
                        <ArrowRight size={12} className="text-[#D4D4D4] dark:text-[#445060] group-hover:text-[#FFC717] group-hover:translate-x-0.5 transition-all shrink-0" />
                      </Link>
                    ))}
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#F0F0F0] dark:border-[#3A4750]">
                    <Link href="/solutions" onClick={() => setActiveMenu(null)} className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#607882] dark:text-[#7A8E98] hover:text-[#FFC717] dark:hover:text-[#FFC717] transition-colors group">
                      Explore all solutions <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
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

                {/* Resource items */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#607882] dark:text-[#556070] mb-4">Tools &amp; Content</p>
                  <div className="grid grid-cols-2 gap-1">
                    {resources.map((r) => (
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
                              <span className="shrink-0 text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-[#FFC717]/15 text-[#FFC717] border border-[#FFC717]/20">
                                {r.badge}
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-[#607882] dark:text-[#7A8E98] leading-relaxed">{r.description}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Right — featured highlight */}
                <div className="flex flex-col gap-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#607882] dark:text-[#556070] mb-4">Featured</p>
                    <div className="p-4 rounded-xl border border-[#FFC717]/25 bg-[#FFC717]/5 dark:bg-[#FFC717]/4">
                      <div className="text-[9px] font-bold uppercase tracking-widest text-[#FFC717] mb-2">New for 2026</div>
                      <div className="text-sm font-bold text-[#303841] dark:text-white mb-1.5 leading-snug">2026 CPT &amp; ICD-10 Code Updates</div>
                      <div className="text-xs text-[#607882] dark:text-[#7A8E98] leading-relaxed mb-3">
                        Stay compliant with the latest CMS code changes. Download our complete reference guide for 2026.
                      </div>
                      <Link href="/resources/cpt-icd10-2026" onClick={() => setActiveMenu(null)} className="inline-flex items-center gap-1 text-xs font-bold text-[#FFC717] hover:gap-2 transition-all group">
                        Download free <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl border border-[#E4E4E4] dark:border-[#3A4750] bg-[#F5F5F5] dark:bg-[#303841]">
                    <div className="text-[9px] font-bold uppercase tracking-widest text-[#607882] dark:text-[#556070] mb-2">Popular</div>
                    <div className="text-sm font-bold text-[#303841] dark:text-white mb-1.5">Free Revenue Leak Audit</div>
                    <div className="text-xs text-[#607882] dark:text-[#7A8E98] leading-relaxed mb-3">
                      A certified RCM expert will review your billing data and identify where revenue is slipping.
                    </div>
                    <Link href="/resources/free-audit" onClick={() => setActiveMenu(null)} className="inline-flex items-center gap-1 text-xs font-bold text-[#303841] dark:text-[#EEEEEE] hover:text-[#FFC717] dark:hover:text-[#FFC717] hover:gap-2 transition-all group">
                      Request audit <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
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
            className="md:hidden bg-white dark:bg-[#2C353D] border-t border-[#e4e4e7] dark:border-[#445060] overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-1">

              {/* Mobile Products */}
              <div className="py-3 border-b border-[#f0f0f0] dark:border-[#3A4750]">
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#607882] dark:text-[#556070] mb-3">Products</div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                  {products.map((p) => (
                    <Link key={p.href} href={p.href} onClick={() => setMobileOpen(false)} className="flex items-center gap-2 py-1.5 group">
                      <p.icon size={12} className="text-[#FFC717]/70 shrink-0" />
                      <span className="text-xs text-[#3A4750] dark:text-[#B0BFC8] group-hover:text-[#FFC717] transition-colors">{p.label}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Mobile Solutions */}
              <div className="py-3 border-b border-[#f0f0f0] dark:border-[#3A4750]">
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#607882] dark:text-[#556070] mb-2">Solutions — By Role</div>
                {byRole.map((r) => (
                  <Link key={r.href} href={r.href} onClick={() => setMobileOpen(false)} className="flex items-center gap-2 py-1.5 group">
                    <r.icon size={12} className="text-[#FFC717]/70 shrink-0" />
                    <span className="text-xs text-[#3A4750] dark:text-[#B0BFC8] group-hover:text-[#FFC717] transition-colors">{r.label}</span>
                  </Link>
                ))}
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#607882] dark:text-[#556070] mt-3 mb-2">Solutions — By Organisation</div>
                {byOrg.map((o) => (
                  <Link key={o.href} href={o.href} onClick={() => setMobileOpen(false)} className="flex items-center gap-2 py-1.5 group">
                    <span className="text-[9px] font-black text-[#FFC717]/70 w-5">{o.tier}</span>
                    <span className="text-xs text-[#3A4750] dark:text-[#B0BFC8] group-hover:text-[#FFC717] transition-colors">{o.label}</span>
                  </Link>
                ))}
              </div>

              {/* Mobile Resources */}
              <div className="py-3 border-b border-[#f0f0f0] dark:border-[#3A4750]">
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#607882] dark:text-[#556070] mb-2">Resources</div>
                {resources.map((r) => (
                  <Link key={r.href} href={r.href} onClick={() => setMobileOpen(false)} className="flex items-center gap-2 py-1.5 group">
                    <r.icon size={12} className="text-[#FFC717]/70 shrink-0" />
                    <span className="text-xs text-[#3A4750] dark:text-[#B0BFC8] group-hover:text-[#FFC717] transition-colors">{r.label}</span>
                    {r.badge && <span className="text-[9px] font-bold text-[#FFC717]/70">{r.badge}</span>}
                  </Link>
                ))}
              </div>

              <Link href="/pricing" onClick={() => setMobileOpen(false)} className="text-sm text-[#3A4750] dark:text-[#B0BFC8] hover:text-[#303841] dark:hover:text-white py-2.5 border-b border-[#f0f0f0] dark:border-[#3A4750] transition-colors">Pricing</Link>
              <Link href="/contact" onClick={() => setMobileOpen(false)} className="text-sm text-[#3A4750] dark:text-[#B0BFC8] hover:text-[#303841] dark:hover:text-white py-2.5 transition-colors">Contact Us</Link>
              <Link href="/contact#demo" onClick={() => setMobileOpen(false)} className="mt-3 px-5 py-3 bg-[#f5c518] text-black text-sm font-bold rounded-lg text-center hover:bg-[#e0b010] transition-colors">Book a Demo</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
