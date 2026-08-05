// "use client";

// import { useState, useEffect, useRef } from "react";
// import Link from "next/link";
// import {
//   Menu, X, ChevronDown, Sun, Moon, ArrowRight,
//   Sparkles, Database, Code2, FileCheck, ShieldCheck, FileText, TrendingUp, BarChart3,
//   DollarSign, Stethoscope, Users, Building, Building2,
//   ClipboardCheck, Zap,
//   BookOpen, Calculator, GraduationCap, Star,
//   Info, Users2, Award, Briefcase, Heart, Newspaper,
// } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useTheme } from "./ThemeProvider";

// /* Brand logo (per-theme) — sourced from the landing page */
// const LOGO_LIGHT = "https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1784035968322%3A0.368070313513583.png";
// const LOGO_DARK  = "https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1784033234719%3A0.4788670856336841.png";

// /* ── Solutions (what we do) ── */
// const solutions = [
//   { label: "NextCode.Ai",           description: "AI-powered medical coding engine",        icon: Sparkles,    href: "/solutions/nextcode-ai",     badge: "AI"  },
//   { label: "EDM",                   description: "Electronic Data Management",              icon: Database,    href: "/solutions/edm",             badge: "New" },
//   { label: "Medical Coding",        description: "ICD-10, CPT & HCC · 30+ specialties",     icon: Code2,       href: "/solutions/medical-coding",  badge: null  },
//   { label: "Billing Solutions",     description: "Claims processing & denial mgmt",         icon: FileCheck,   href: "/solutions/billing",         badge: null  },
//   { label: "Auditing Solutions",    description: "Compliance audits & accuracy reviews",    icon: ShieldCheck, href: "/solutions/auditing",        badge: null  },
//   { label: "Clinical Documentation",description: "CDI programs · documentation gaps",       icon: FileText,    href: "/solutions/cdi",             badge: null  },
//   { label: "Risk Adjustment & HCC", description: "HCC coding & risk score optimization",    icon: TrendingUp,  href: "/solutions/risk-adjustment", badge: null  },
//   { label: "RCM Analytics",         description: "Real-time KPI dashboards & A/R",          icon: BarChart3,   href: "/solutions/analytics",       badge: null  },
// ];

// /* ── Who We Serve — By Organization ── */
// const byOrg = [
//   { tier: "T1", label: "Health Systems & Hospitals",         href: "/who-we-serve/health-systems",   icon: Building2   },
//   { tier: "T2", label: "Physician Groups & Medical Practices", href: "/who-we-serve/physician-groups", icon: Users     },
//   { tier: "T3", label: "Ambulatory & Outpatient Organizations", href: "/who-we-serve/ambulatory",     icon: Building    },
//   { tier: "T4", label: "Specialty Practices",                href: "/who-we-serve/specialty",        icon: Stethoscope },
// ];

// /* ── Who We Serve — By Focus Areas ── */
// const byFocus = [
//   { label: "Quality Focus",          icon: ClipboardCheck, href: "/who-we-serve/quality"          },
//   { label: "Productivity Focus",     icon: Zap,            href: "/who-we-serve/productivity"     },
//   { label: "Compliance Focus",       icon: ShieldCheck,    href: "/who-we-serve/compliance"       },
//   { label: "Revenue Recovery Focus", icon: DollarSign,     href: "/who-we-serve/revenue-recovery" },
// ];

// /* ── Resources — Tools & Content ── */
// const resourcesTools = [
//   { label: "2026 CPT/ICD-10 Codes",  description: "Updated code sets & mapping guides",  icon: BookOpen,       badge: "New for 2026", href: "/resources/cpt-icd10-2026"        },
//   { label: "Coding Accuracy Sample", description: "A real accuracy report from our coders", icon: ClipboardCheck, badge: null,        href: "/resources/coding-accuracy-sample" },
//   { label: "Glossary & Education",   description: "RCM terminology & coding guides",     icon: GraduationCap,  badge: null,           href: "/resources/glossary"               },
//   { label: "Revenue Leak Calculator",description: "See how much revenue you're losing",  icon: Calculator,     badge: "Popular",      href: "/resources/revenue-leak-calculator" },
// ];

// /* ── Resources — Social Proof ── */
// const socialProof = [
//   { label: "Client Testimonials", description: "What our clients say",        icon: Star,     href: "/resources/testimonials" },
//   { label: "Case Studies",        description: "Real outcomes we've delivered", icon: FileText, href: "/resources/case-studies" },
// ];

// /* ── Company ── */
// const company = [
//   { label: "About",        description: "Our story, mission, and team",                icon: Info,      href: "../app/about-us/"       },
//   { label: "Leadership",   description: "The leaders driving our vision",              icon: Users2,    href: "/company/leadership"  },
//   { label: "Certificates", description: "Our compliance & security credentials",       icon: Award,     href: "/company/certificates" },
//   { label: "Careers",      description: "Join a team redefining RCM",                  icon: Briefcase, href: "/company/careers"     },
//   { label: "Culture",      description: "How we work and what we value",               icon: Heart,     href: "/company/culture"     },
//   { label: "Company News", description: "Announcements, partnerships & press",         icon: Newspaper, href: "/company/news"        },
// ];

// type MenuKey = "solutions" | "whoweserve" | "resources" | "company" | null;

// const triggers: { key: Exclude<MenuKey, null>; label: string }[] = [
//   { key: "solutions",  label: "Solutions" },
//   { key: "whoweserve", label: "Who We Serve" },
//   { key: "resources",  label: "Resources" },
//   { key: "company",    label: "Company" },
// ];

// export default function Navbar({ onDark = false }: { onDark?: boolean }) {
//   const [scrolled, setScrolled]     = useState(false);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [activeMenu, setActiveMenu] = useState<MenuKey>(null);
//   const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
//   const { theme, toggle } = useTheme();

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 20);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   const openMenu  = (key: MenuKey) => { if (closeTimer.current) clearTimeout(closeTimer.current); setActiveMenu(key); };
//   const closeMenu = () => { closeTimer.current = setTimeout(() => setActiveMenu(null), 130); };

//   // On a dark hero the transparent bar needs light content; once scrolled it goes solid, so revert.
//   const light = onDark && !scrolled;

//   return (
//     <header
//       className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
//         scrolled
//           ? "bg-white/90 dark:bg-[#242C33]/90 backdrop-blur-2xl border-b border-black/[0.06] dark:border-white/[0.06] shadow-[0_4px_24px_-8px_rgba(0,0,0,0.10)] dark:shadow-[0_4px_24px_-8px_rgba(0,0,0,0.45)]"
//           : "bg-transparent"
//       }`}
//      style={{ fontFamily: "var(--font-helvatica-neue)" }}>
//       {/* ── Nav bar ── */}
//       <nav className="max-w-screen mx-[30px] px-6 lg:px-8 h-[60px] flex items-center justify-between">

//         {/* Logo */}
//         <Link href="/" className="flex items-center shrink-0 transition-transform duration-200 hover:scale-[1.02]" aria-label="Valerion Health — Home">
//           {light ? (
//             /* eslint-disable-next-line @next/next/no-img-element */
//             <img src={LOGO_DARK} alt="Valerion Health" width={150} height={30} className="h-8 w-auto object-contain" draggable={false} />
//           ) : (
//             <>
//               {/* eslint-disable-next-line @next/next/no-img-element */}
//               <img src={LOGO_LIGHT} alt="Valerion Health" width={150} height={30} className="h-8 w-auto object-contain block dark:hidden" draggable={false} />
//               {/* eslint-disable-next-line @next/next/no-img-element */}
//               <img src={LOGO_DARK} alt="" aria-hidden="true" width={150} height={30} className="h-8 w-auto object-contain hidden dark:block" draggable={false} />
//             </>
//           )}
//         </Link>

//         {/* Desktop links */}
//         <div className="hidden md:flex items-center gap-2">
//           {triggers.map((t) => (
//             <div key={t.key} onMouseEnter={() => openMenu(t.key)} onMouseLeave={closeMenu}>
//               <button className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-base font-medium transition-all duration-200 ${activeMenu === t.key ? (light ? "bg-white/15 text-white" : "bg-[#303841]/[0.06] dark:bg-white/10 text-[#FFB700] dark:text-white") : (light ? "text-white/85 hover:text-white hover:bg-white" : "text-black dark:text-[#B0BFC8] hover:text-[#303841] dark:hover:text-white dark:hover:bg-white/[0.06]")}`}>
//                 {t.label}
//                 <motion.span animate={{ rotate: activeMenu === t.key ? 180 : 0 }} transition={{ duration: 0.2 }} className="inline-flex">
//                   <ChevronDown size={14} />
//                 </motion.span>
//               </button>
//             </div>
//           ))}

//           <Link href="/contact" className={`px-3.5 py-2 rounded-full text-sm font-bold transition-all duration-200 ${light ? "text-white/85 hover:text-white hover:bg-white/10" : "text-black dark:text-[#B0BFC8] hover:text-[#303841] dark:hover:text-white hover:bg-[#303841]/[0.04] dark:hover:bg-white/[0.06]"}`}>
//             Contact Us
//           </Link>
//         </div>

//         {/* Right side */}
//         <div className="hidden md:flex items-center gap-2.5">
//           <button onClick={toggle} aria-label="Toggle theme" className={`p-2.5 rounded-full transition-all duration-200 ${light ? "bg-white/10 text-white hover:bg-white/20 hover:text-[#FFC717]" : "bg-[#303841]/[0.05] dark:bg-white/[0.06] text-[#3A4750] dark:text-[#A0B0BA] hover:bg-[#FFC717]/15 hover:text-[#FFC717]"}`}>
//             <AnimatePresence mode="wait" initial={false}>
//               <motion.span key={theme} initial={{ opacity: 0, rotate: -90, scale: 0.8 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={{ opacity: 0, rotate: 90, scale: 0.8 }} transition={{ duration: 0.18 }} className="inline-flex">
//                 {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
//               </motion.span>
//             </AnimatePresence>
//           </button>
//           <Link href="/contact#demo" className="group relative px-5 py-2.5 bg-[#FFC717] text-black text-sm font-bold rounded-full transition-all duration-200 hover:shadow-[0_6px_20px_-4px_rgba(255,199,23,0.55)] hover:scale-[1.03] active:scale-[0.98]">
//             Get Started For Free
//           </Link>
//         </div>

//         {/* Mobile controls */}
//         <div className="md:hidden flex items-center gap-1.5">
//           <button onClick={toggle} aria-label="Toggle theme" className={`p-2.5 rounded-full transition-all duration-200 ${light ? "bg-white/10 text-white hover:text-[#FFC717]" : "bg-[#303841]/[0.05] dark:bg-white/[0.06] text-[#3A4750] dark:text-[#A0B0BA] hover:text-[#FFC717]"}`}>
//             <AnimatePresence mode="wait" initial={false}>
//               <motion.span key={theme} initial={{ opacity: 0, rotate: -90, scale: 0.8 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={{ opacity: 0, rotate: 90, scale: 0.8 }} transition={{ duration: 0.18 }} className="inline-flex">
//                 {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
//               </motion.span>
//             </AnimatePresence>
//           </button>
//           <button className={`p-2 rounded-full transition-colors duration-200 ${light ? "text-white hover:bg-white/10" : "text-[#303841] dark:text-white hover:bg-[#303841]/[0.05] dark:hover:bg-white/[0.06]"}`} onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
//             <AnimatePresence mode="wait" initial={false}>
//               <motion.span key={mobileOpen ? "close" : "open"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }} className="inline-flex">
//                 {mobileOpen ? <X size={22} /> : <Menu size={22} />}
//               </motion.span>
//             </AnimatePresence>
//           </button>
//         </div>
//       </nav>

//       {/* ══ SOLUTIONS mega menu ══ */}
//       <AnimatePresence>
//         {activeMenu === "solutions" && (
//           <motion.div
//             initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
//             transition={{ duration: 0.2, ease: "easeOut" }}
//             className="absolute top-full left-0 right-0 bg-white/98 dark:bg-[#242C33]/98 backdrop-blur-xl border-b border-black/[0.06] dark:border-white/[0.06] shadow-[0_20px_48px_-12px_rgba(0,0,0,0.18)] dark:shadow-[0_20px_48px_-12px_rgba(0,0,0,0.5)] rounded-b-2xl"
//             onMouseEnter={() => openMenu("solutions")} onMouseLeave={closeMenu}
//           >
//             <div className="max-w-7xl mx-auto px-6 lg:px-8 py-9">
//               <div className="grid grid-cols-[1fr_260px] gap-10">
//                 <div>
//                   <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#607882] dark:text-[#556070] mb-4">What We Do</p>
//                   <div className="grid grid-cols-2 gap-1">
//                     {solutions.map((s) => (
//                       <Link key={s.href} href={s.href} onClick={() => setActiveMenu(null)}
//                         className="group flex items-start gap-3 p-3 rounded-xl hover:bg-[#F5F5F5] dark:hover:bg-[#3A4750] transition-colors duration-150"
//                       >
//                         <div className="w-8 h-8 rounded-xl bg-[#FFC717]/10 border border-[#FFC717]/15 flex items-center justify-center shrink-0 mt-0.5 transition-all duration-150 group-hover:bg-[#FFC717]/18 group-hover:scale-105">
//                           <s.icon size={14} className="text-[#FFC717]" />
//                         </div>
//                         <div>
//                           <div className="flex items-center gap-2 leading-snug">
//                             <span className="text-sm font-semibold text-[#303841] dark:text-[#EEEEEE] group-hover:text-[#FFC717] transition-colors">{s.label}</span>
//                             {s.badge && (
//                               <span className="shrink-0 text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-[#FFC717]/15 text-[#FFC717] border border-[#FFC717]/20">{s.badge}</span>
//                             )}
//                           </div>
//                           <div className="text-xs text-[#607882] dark:text-[#7A8E98] mt-0.5 leading-relaxed">{s.description}</div>
//                         </div>
//                       </Link>
//                     ))}
//                   </div>
//                   <div className="mt-4 pt-4 border-t border-black/[0.05] dark:border-white/[0.06]">
//                     <Link href="/solutions" onClick={() => setActiveMenu(null)} className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#607882] dark:text-[#7A8E98] hover:text-[#FFC717] dark:hover:text-[#FFC717] transition-colors group">
//                       View all solutions <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
//                     </Link>
//                   </div>
//                 </div>

//                 {/* Featured card */}
//                 <div className="flex flex-col justify-between">
//                   <div>
//                     <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#607882] dark:text-[#556070] mb-4">Why Valerion</p>
//                     <div className="flex flex-col gap-3 text-sm">
//                       {["99.7% coding accuracy guaranteed", "24-hr turnaround on all submissions", "HIPAA, ISO 27001 & SOC 2 certified", "No long-term contract required"].map((f) => (
//                         <div key={f} className="flex items-center gap-2.5">
//                           <span className="w-1.5 h-1.5 rounded-full bg-[#FFC717] shrink-0" />
//                           <span className="text-[#3A4750] dark:text-[#B0BFC8]">{f}</span>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                   <div className="mt-6 p-4 rounded-2xl bg-[#FFC717]/8 border border-[#FFC717]/20 dark:bg-[#FFC717]/5 shadow-[0_4px_16px_-4px_rgba(255,199,23,0.15)]">
//                     <div className="text-[9px] font-bold uppercase tracking-widest text-[#FFC717] mb-1.5">New</div>
//                     <div className="text-sm font-bold text-[#303841] dark:text-white leading-snug mb-1">Meet NextCode.Ai</div>
//                     <div className="text-xs text-[#607882] dark:text-[#7A8E98] leading-relaxed mb-3">Our AI coding engine reads clinical docs and predicts codes — with reasoning attached.</div>
//                     <Link href="/solutions/nextcode-ai" onClick={() => setActiveMenu(null)} className="inline-flex items-center gap-1 text-xs font-bold text-[#FFC717] hover:gap-2 transition-all group">
//                       Explore <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
//                     </Link>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* ══ WHO WE SERVE mega menu ══ */}
//       <AnimatePresence>
//         {activeMenu === "whoweserve" && (
//           <motion.div
//             initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
//             transition={{ duration: 0.2, ease: "easeOut" }}
//             className="absolute top-full left-0 right-0 bg-white/98 dark:bg-[#242C33]/98 backdrop-blur-xl border-b border-black/[0.06] dark:border-white/[0.06] shadow-[0_20px_48px_-12px_rgba(0,0,0,0.18)] dark:shadow-[0_20px_48px_-12px_rgba(0,0,0,0.5)] rounded-b-2xl"
//             onMouseEnter={() => openMenu("whoweserve")} onMouseLeave={closeMenu}
//           >
//             <div className="max-w-7xl mx-auto px-6 lg:px-8 py-9">
//               <div className="grid grid-cols-[1fr_1fr_280px] gap-10">

//                 {/* By Organization */}
//                 <div>
//                   <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#607882] dark:text-[#556070] mb-4">By Organization</p>
//                   <div className="flex flex-col gap-1.5">
//                     {byOrg.map((o) => (
//                       <Link key={o.href} href={o.href} onClick={() => setActiveMenu(null)}
//                         className="group flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#F5F5F5] dark:hover:bg-[#3A4750] transition-colors duration-150"
//                       >
//                         <div className="w-8 h-8 rounded-xl bg-[#303841] dark:bg-[#445060] flex items-center justify-center shrink-0 transition-all duration-150 group-hover:bg-[#FFC717] group-hover:scale-105">
//                           <span className="text-[10px] font-black text-[#FFC717] group-hover:text-[#303841] transition-colors">{o.tier}</span>
//                         </div>
//                         <span className="text-sm font-semibold text-[#303841] dark:text-[#EEEEEE] group-hover:text-[#FFC717] transition-colors leading-snug">{o.label}</span>
//                       </Link>
//                     ))}
//                   </div>
//                 </div>

//                 {/* By Focus Areas */}
//                 <div>
//                   <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#607882] dark:text-[#556070] mb-4">By Focus Areas</p>
//                   <div className="flex flex-col gap-1.5">
//                     {byFocus.map((f) => (
//                       <Link key={f.href} href={f.href} onClick={() => setActiveMenu(null)}
//                         className="group flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#F5F5F5] dark:hover:bg-[#3A4750] transition-colors duration-150"
//                       >
//                         <div className="w-8 h-8 rounded-xl bg-[#FFC717]/10 border border-[#FFC717]/15 flex items-center justify-center shrink-0 transition-all duration-150 group-hover:bg-[#FFC717]/18 group-hover:scale-105">
//                           <f.icon size={14} className="text-[#FFC717]" />
//                         </div>
//                         <span className="text-sm font-semibold text-[#303841] dark:text-[#EEEEEE] group-hover:text-[#FFC717] transition-colors leading-snug">{f.label}</span>
//                       </Link>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Featured card */}
//                 <div className="flex flex-col justify-center">
//                   <div className="p-5 rounded-2xl bg-[#FFC717]/8 border border-[#FFC717]/20 dark:bg-[#FFC717]/5 shadow-[0_4px_16px_-4px_rgba(255,199,23,0.15)]">
//                     <div className="text-[9px] font-bold uppercase tracking-widest text-[#FFC717] mb-1.5">Not Sure Where You Fit?</div>
//                     <div className="text-sm font-bold text-[#303841] dark:text-white leading-snug mb-1.5">Every model, tailored to you</div>
//                     <div className="text-xs text-[#607882] dark:text-[#7A8E98] leading-relaxed mb-3">Tell us about your organization and we&apos;ll map the right coding, delivery, and technology mix to your goals.</div>
//                     <Link href="/contact" onClick={() => setActiveMenu(null)} className="inline-flex items-center gap-1 text-xs font-bold text-[#FFC717] hover:gap-2 transition-all group">
//                       Talk to an expert <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
//                     </Link>
//                   </div>
//                 </div>

//               </div>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* ══ RESOURCES mega menu ══ */}
//       <AnimatePresence>
//         {activeMenu === "resources" && (
//           <motion.div
//             initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
//             transition={{ duration: 0.2, ease: "easeOut" }}
//             className="absolute top-full left-0 right-0 bg-white/98 dark:bg-[#242C33]/98 backdrop-blur-xl border-b border-black/[0.06] dark:border-white/[0.06] shadow-[0_20px_48px_-12px_rgba(0,0,0,0.18)] dark:shadow-[0_20px_48px_-12px_rgba(0,0,0,0.5)] rounded-b-2xl"
//             onMouseEnter={() => openMenu("resources")} onMouseLeave={closeMenu}
//           >
//             <div className="max-w-7xl mx-auto px-6 lg:px-8 py-9">
//               <div className="grid grid-cols-[1fr_280px] gap-10">

//                 {/* Tools & Content */}
//                 <div>
//                   <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#607882] dark:text-[#556070] mb-4">Tools &amp; Content</p>
//                   <div className="grid grid-cols-2 gap-1">
//                     {resourcesTools.map((r) => (
//                       <Link key={r.href} href={r.href} onClick={() => setActiveMenu(null)}
//                         className="group flex items-start gap-3 p-3 rounded-xl hover:bg-[#F5F5F5] dark:hover:bg-[#3A4750] transition-colors duration-150"
//                       >
//                         <div className="w-8 h-8 rounded-xl bg-[#FFC717]/10 border border-[#FFC717]/15 flex items-center justify-center shrink-0 mt-0.5 transition-all duration-150 group-hover:bg-[#FFC717]/18 group-hover:scale-105">
//                           <r.icon size={14} className="text-[#FFC717]" />
//                         </div>
//                         <div className="flex-1 min-w-0">
//                           <div className="flex items-center gap-2 mb-0.5">
//                             <span className="text-sm font-semibold text-[#303841] dark:text-[#EEEEEE] group-hover:text-[#FFC717] transition-colors leading-snug">{r.label}</span>
//                             {r.badge && (
//                               <span className="shrink-0 text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-[#FFC717]/15 text-[#FFC717] border border-[#FFC717]/20">{r.badge}</span>
//                             )}
//                           </div>
//                           <div className="text-xs text-[#607882] dark:text-[#7A8E98] leading-relaxed">{r.description}</div>
//                         </div>
//                       </Link>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Social Proof */}
//                 <div>
//                   <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#607882] dark:text-[#556070] mb-4">Social Proof</p>
//                   <div className="flex flex-col gap-1">
//                     {socialProof.map((r) => (
//                       <Link key={r.href} href={r.href} onClick={() => setActiveMenu(null)}
//                         className="group flex items-start gap-3 p-3 rounded-xl hover:bg-[#F5F5F5] dark:hover:bg-[#3A4750] transition-colors duration-150"
//                       >
//                         <div className="w-8 h-8 rounded-xl bg-[#FFC717]/10 border border-[#FFC717]/15 flex items-center justify-center shrink-0 mt-0.5 transition-all duration-150 group-hover:bg-[#FFC717]/18 group-hover:scale-105">
//                           <r.icon size={14} className="text-[#FFC717]" />
//                         </div>
//                         <div>
//                           <div className="text-sm font-semibold text-[#303841] dark:text-[#EEEEEE] group-hover:text-[#FFC717] transition-colors leading-snug">{r.label}</div>
//                           <div className="text-xs text-[#607882] dark:text-[#7A8E98] mt-0.5 leading-relaxed">{r.description}</div>
//                         </div>
//                       </Link>
//                     ))}
//                   </div>
//                   <div className="mt-4 p-4 rounded-2xl border border-[#FFC717]/25 bg-[#FFC717]/5 dark:bg-[#FFC717]/4 shadow-[0_4px_16px_-4px_rgba(255,199,23,0.15)]">
//                     <div className="text-[9px] font-bold uppercase tracking-widest text-[#FFC717] mb-2">New for 2026</div>
//                     <div className="text-sm font-bold text-[#303841] dark:text-white mb-1.5 leading-snug">2026 CPT &amp; ICD-10 Updates</div>
//                     <div className="text-xs text-[#607882] dark:text-[#7A8E98] leading-relaxed mb-3">Stay compliant with the latest CMS code changes — download the reference guide.</div>
//                     <Link href="/resources/cpt-icd10-2026" onClick={() => setActiveMenu(null)} className="inline-flex items-center gap-1 text-xs font-bold text-[#FFC717] hover:gap-2 transition-all group">
//                       Download free <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
//                     </Link>
//                   </div>
//                 </div>

//               </div>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* ══ COMPANY mega menu ══ */}
//       <AnimatePresence>
//         {activeMenu === "company" && (
//           <motion.div
//             initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
//             transition={{ duration: 0.2, ease: "easeOut" }}
//             className="absolute top-full left-0 right-0 bg-white/98 dark:bg-[#242C33]/98 backdrop-blur-xl border-b border-black/[0.06] dark:border-white/[0.06] shadow-[0_20px_48px_-12px_rgba(0,0,0,0.18)] dark:shadow-[0_20px_48px_-12px_rgba(0,0,0,0.5)] rounded-b-2xl"
//             onMouseEnter={() => openMenu("company")} onMouseLeave={closeMenu}
//           >
//             <div className="max-w-7xl mx-auto px-6 lg:px-8 py-9">
//               <div className="grid grid-cols-[1fr_260px] gap-10">

//                 <div>
//                   <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#607882] dark:text-[#556070] mb-4">Who We Are</p>
//                   <div className="grid grid-cols-2 gap-1">
//                     {company.map((c) => (
//                       <Link key={c.href} href={c.href} onClick={() => setActiveMenu(null)}
//                         className="group flex items-start gap-3 p-3 rounded-xl hover:bg-[#F5F5F5] dark:hover:bg-[#3A4750] transition-colors duration-150"
//                       >
//                         <div className="w-8 h-8 rounded-xl bg-[#FFC717]/10 border border-[#FFC717]/15 flex items-center justify-center shrink-0 mt-0.5 transition-all duration-150 group-hover:bg-[#FFC717]/18 group-hover:scale-105">
//                           <c.icon size={14} className="text-[#FFC717]" />
//                         </div>
//                         <div>
//                           <div className="text-sm font-semibold text-[#303841] dark:text-[#EEEEEE] group-hover:text-[#FFC717] transition-colors leading-snug">{c.label}</div>
//                           <div className="text-xs text-[#607882] dark:text-[#7A8E98] mt-0.5 leading-relaxed">{c.description}</div>
//                         </div>
//                       </Link>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Featured card */}
//                 <div className="flex flex-col justify-between">
//                   <div>
//                     <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#607882] dark:text-[#556070] mb-4">We&apos;re Hiring</p>
//                     <div className="p-4 rounded-2xl bg-[#FFC717]/8 border border-[#FFC717]/20 dark:bg-[#FFC717]/5 shadow-[0_4px_16px_-4px_rgba(255,199,23,0.15)]">
//                       <div className="text-[9px] font-bold uppercase tracking-widest text-[#FFC717] mb-1.5">Join the Team</div>
//                       <div className="text-sm font-bold text-[#303841] dark:text-white leading-snug mb-1">Build the Future of RCM</div>
//                       <div className="text-xs text-[#607882] dark:text-[#7A8E98] leading-relaxed mb-3">We&apos;re growing fast. Come work with a team redefining how healthcare manages revenue.</div>
//                       <Link href="/company/careers" onClick={() => setActiveMenu(null)} className="inline-flex items-center gap-1 text-xs font-bold text-[#FFC717] hover:gap-2 transition-all group">
//                         View open roles <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
//                       </Link>
//                     </div>
//                   </div>
//                   <div className="mt-4 p-4 rounded-2xl border border-black/[0.06] dark:border-white/[0.06] bg-[#F5F5F5] dark:bg-[#303841]">
//                     <div className="text-[9px] font-bold uppercase tracking-widest text-[#607882] dark:text-[#556070] mb-1.5">Recent News</div>
//                     <div className="text-sm font-bold text-[#303841] dark:text-white mb-1 leading-snug">Valerion Launches NextCode.Ai</div>
//                     <div className="text-xs text-[#607882] dark:text-[#7A8E98] leading-relaxed mb-3">Our AI-assisted coding engine is now available for health systems and physician groups.</div>
//                     <Link href="/company/news" onClick={() => setActiveMenu(null)} className="inline-flex items-center gap-1 text-xs font-bold text-[#303841] dark:text-[#EEEEEE] hover:text-[#FFC717] dark:hover:text-[#FFC717] hover:gap-2 transition-all group">
//                       Read more <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
//                     </Link>
//                   </div>
//                 </div>

//               </div>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* ── Mobile menu ── */}
//       <AnimatePresence>
//         {mobileOpen && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
//             transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
//             className="md:hidden bg-white/98 dark:bg-[#242C33]/98 backdrop-blur-xl border-t border-black/[0.06] dark:border-white/[0.06] overflow-hidden max-h-[80vh] overflow-y-auto rounded-b-2xl shadow-[0_20px_48px_-12px_rgba(0,0,0,0.18)] dark:shadow-[0_20px_48px_-12px_rgba(0,0,0,0.5)]"
//           >
//             <div className="px-6 py-4 flex flex-col gap-1">

//               {/* Mobile Solutions */}
//               <div className="py-3 border-b border-black/[0.05] dark:border-white/[0.06]">
//                 <div className="text-[10px] font-bold uppercase tracking-widest text-[#607882] dark:text-[#556070] mb-3">Solutions</div>
//                 <div className="grid grid-cols-2 gap-x-4 gap-y-1">
//                   {solutions.map((s) => (
//                     <Link key={s.href} href={s.href} onClick={() => setMobileOpen(false)} className="flex items-center gap-2 py-1.5 group">
//                       <s.icon size={12} className="text-[#FFC717]/70 shrink-0" />
//                       <span className="text-xs text-[#3A4750] dark:text-[#B0BFC8] group-hover:text-[#FFC717] transition-colors">{s.label}</span>
//                     </Link>
//                   ))}
//                 </div>
//               </div>

//               {/* Mobile Who We Serve */}
//               <div className="py-3 border-b border-black/[0.05] dark:border-white/[0.06]">
//                 <div className="text-[10px] font-bold uppercase tracking-widest text-[#607882] dark:text-[#556070] mb-2">Who We Serve — By Organization</div>
//                 {byOrg.map((o) => (
//                   <Link key={o.href} href={o.href} onClick={() => setMobileOpen(false)} className="flex items-center gap-2 py-1.5 group">
//                     <span className="text-[9px] font-black text-[#FFC717]/70 w-5">{o.tier}</span>
//                     <span className="text-xs text-[#3A4750] dark:text-[#B0BFC8] group-hover:text-[#FFC717] transition-colors">{o.label}</span>
//                   </Link>
//                 ))}
//                 <div className="text-[10px] font-bold uppercase tracking-widest text-[#607882] dark:text-[#556070] mt-3 mb-2">By Focus Areas</div>
//                 {byFocus.map((f) => (
//                   <Link key={f.href} href={f.href} onClick={() => setMobileOpen(false)} className="flex items-center gap-2 py-1.5 group">
//                     <f.icon size={12} className="text-[#FFC717]/70 shrink-0" />
//                     <span className="text-xs text-[#3A4750] dark:text-[#B0BFC8] group-hover:text-[#FFC717] transition-colors">{f.label}</span>
//                   </Link>
//                 ))}
//               </div>

//               {/* Mobile Resources */}
//               <div className="py-3 border-b border-black/[0.05] dark:border-white/[0.06]">
//                 <div className="text-[10px] font-bold uppercase tracking-widest text-[#607882] dark:text-[#556070] mb-2">Resources — Tools &amp; Content</div>
//                 {resourcesTools.map((r) => (
//                   <Link key={r.href} href={r.href} onClick={() => setMobileOpen(false)} className="flex items-center gap-2 py-1.5 group">
//                     <r.icon size={12} className="text-[#FFC717]/70 shrink-0" />
//                     <span className="text-xs text-[#3A4750] dark:text-[#B0BFC8] group-hover:text-[#FFC717] transition-colors">{r.label}</span>
//                     {r.badge && <span className="text-[9px] font-bold text-[#FFC717]/70">{r.badge}</span>}
//                   </Link>
//                 ))}
//                 <div className="text-[10px] font-bold uppercase tracking-widest text-[#607882] dark:text-[#556070] mt-3 mb-2">Social Proof</div>
//                 {socialProof.map((r) => (
//                   <Link key={r.href} href={r.href} onClick={() => setMobileOpen(false)} className="flex items-center gap-2 py-1.5 group">
//                     <r.icon size={12} className="text-[#FFC717]/70 shrink-0" />
//                     <span className="text-xs text-[#3A4750] dark:text-[#B0BFC8] group-hover:text-[#FFC717] transition-colors">{r.label}</span>
//                   </Link>
//                 ))}
//               </div>

//               {/* Mobile Company */}
//               <div className="py-3 border-b border-black/[0.05] dark:border-white/[0.06]">
//                 <div className="text-[10px] font-bold uppercase tracking-widest text-[#607882] dark:text-[#556070] mb-2">Company</div>
//                 {company.map((c) => (
//                   <Link key={c.href} href={c.href} onClick={() => setMobileOpen(false)} className="flex items-center gap-2 py-1.5 group">
//                     <c.icon size={12} className="text-[#FFC717]/70 shrink-0" />
//                     <span className="text-xs text-[#3A4750] dark:text-[#B0BFC8] group-hover:text-[#FFC717] transition-colors">{c.label}</span>
//                   </Link>
//                 ))}
//               </div>

//               <Link href="/contact" onClick={() => setMobileOpen(false)} className="text-sm text-[#3A4750] dark:text-[#B0BFC8] hover:text-[#303841] dark:hover:text-white py-2.5 transition-colors">Contact Us</Link>
//               <Link href="/contact#demo" onClick={() => setMobileOpen(false)} className="mt-3 px-5 py-3 bg-[#FFC717] text-black text-sm font-bold rounded-full text-center hover:bg-[#e0b010] transition-colors">Get Started For Free</Link>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// }


// "use client";

// import { useState, useEffect, useRef, useCallback, useSyncExternalStore } from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import {
//   Menu, X, ChevronDown, Sun, Moon, ArrowRight,
//   Sparkles, Database, Code2, FileCheck, ShieldCheck, FileText, TrendingUp, BarChart3,
//   DollarSign, Stethoscope, Users, Building, Building2,
//   ClipboardCheck, Zap,
//   BookOpen, Calculator, GraduationCap, Star,
//   Info, Users2, Award, Briefcase, Heart, Newspaper,
//   type LucideIcon,
// } from "lucide-react";
// import { motion, AnimatePresence, useReducedMotion, type Variants } from "framer-motion";
// import { useTheme } from "./ThemeProvider";

// /* Brand logo (per-theme) — sourced from the landing page */
// const LOGO_LIGHT = "https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1784035968322%3A0.368070313513583.png";
// const LOGO_DARK  = "https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1784033234719%3A0.4788670856336841.png";

// /* ── Solutions (what we do) ── */
// const solutions = [
//   { label: "NextCode.Ai",            description: "AI-powered medical coding engine",     icon: Sparkles,    href: "/solutions/nextcode-ai",     badge: "AI"  },
//   { label: "EDM",                    description: "Electronic Data Management",           icon: Database,    href: "/solutions/edm",             badge: "New" },
//   { label: "Medical Coding",         description: "ICD-10, CPT & HCC · 30+ specialties",  icon: Code2,       href: "/solutions/medical-coding",  badge: null  },
//   { label: "Billing Solutions",      description: "Claims processing & denial mgmt",      icon: FileCheck,   href: "/solutions/billing",         badge: null  },
//   { label: "Auditing Solutions",     description: "Compliance audits & accuracy reviews", icon: ShieldCheck, href: "/solutions/auditing",        badge: null  },
//   { label: "Clinical Documentation", description: "CDI programs · documentation gaps",    icon: FileText,    href: "/solutions/cdi",             badge: null  },
//   { label: "Risk Adjustment & HCC",  description: "HCC coding & risk score optimization", icon: TrendingUp,  href: "/solutions/risk-adjustment", badge: null  },
//   { label: "RCM Analytics",          description: "Real-time KPI dashboards & A/R",       icon: BarChart3,   href: "/solutions/analytics",       badge: null  },
// ];

// /* ── Who We Serve — By Organization ── */
// const byOrg = [
//   { tier: "T1", label: "Health Systems & Hospitals",           href: "/who-we-serve/health-systems-and-hospitals",   icon: Building2   },
//   { tier: "T2", label: "Physician Groups & Medical Practices", href: "/who-we-serve/physician-groups-and-medical-practices", icon: Users       },
//   { tier: "T3", label: "Ambulatory & Outpatient Organizations",href: "/who-we-serve/ambulatory-and-outpatient-organizations",       icon: Building    },
//   { tier: "T4", label: "Specialty Practices",                  href: "/who-we-serve/specialty-practices",        icon: Stethoscope },
// ];

// /* ── Who We Serve — By Focus Areas ── */
// const byFocus = [
//   { label: "Quality Focus",          icon: ClipboardCheck, href: "/who-we-serve/quality"          },
//   { label: "Productivity Focus",     icon: Zap,            href: "/who-we-serve/productivity"     },
//   { label: "Compliance Focus",       icon: ShieldCheck,    href: "/who-we-serve/compliance"       },
//   { label: "Revenue Recovery Focus", icon: DollarSign,     href: "/who-we-serve/revenue-recovery" },
// ];

// /* ── Resources — Tools & Content ── */
// const resourcesTools = [
//   { label: "2026 CPT/ICD-10 Codes",   description: "Updated code sets & mapping guides",     icon: BookOpen,       badge: "2026",    href: "/resources/cpt-icd10-2026"         },
//   { label: "Coding Accuracy Sample",  description: "A real accuracy report from our coders",  icon: ClipboardCheck, badge: null,      href: "/resources/coding-accuracy-sample" },
//   { label: "Glossary & Education",    description: "RCM terminology & coding guides",         icon: GraduationCap,  badge: null,      href: "/resources/glossary"               },
//   { label: "Revenue Leak Calculator", description: "See how much revenue you're losing",      icon: Calculator,     badge: "Popular", href: "/resources/revenue-leak-calculator" },
// ];

// /* ── Resources — Social Proof ── */
// const socialProof = [
//   { label: "Client Testimonials", description: "What our clients say",          icon: Star,     href: "/resources/testimonials" },
//   { label: "Case Studies",        description: "Real outcomes we've delivered", icon: FileText, href: "/resources/case-studies" },
// ];

// /* ── Company ── */
// const company = [
//   { label: "About",        description: "Our story, mission, and team",          icon: Info,      href: "/about-us"             },
//   { label: "Leadership",   description: "The leaders driving our vision",        icon: Users2,    href: "/company/leadership"   },
//   { label: "Certificates", description: "Our compliance & security credentials", icon: Award,     href: "/company/certificates" },
//   { label: "Careers",      description: "Join a team redefining RCM",            icon: Briefcase, href: "/company/careers"      },
//   { label: "Culture",      description: "How we work and what we value",         icon: Heart,     href: "/company/culture"      },
//   { label: "Company News", description: "Announcements, partnerships & press",   icon: Newspaper, href: "/company/news"         },
// ];

// type MenuKey = "solutions" | "whoweserve" | "resources" | "company" | null;

// const triggers: { key: Exclude<MenuKey, null>; label: string; match: string; width: number }[] = [
//   { key: "solutions",  label: "Solutions",    match: "/solutions",     width: 940 },
//   { key: "whoweserve", label: "Who We Serve", match: "/who-we-serve",  width: 980 },
//   { key: "resources",  label: "Resources",    match: "/resources",     width: 900 },
//   { key: "company",    label: "Company",      match: "/company",       width: 860 },
// ];

// /* ─────────────────────────────────────────────────────────────
//    Shared bits
//    ───────────────────────────────────────────────────────────── */

// const HAIRLINE = "border-black/[0.07] dark:border-white/[0.08]";
// const ROW_HOVER = "hover:bg-[#303841]/[0.035] dark:hover:bg-white/[0.045]";
// const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// /* Scroll position is external state, so it's read through useSyncExternalStore
//    rather than mirrored into React state from inside an effect. */
// function subscribeToScroll(onChange: () => void) {
//   window.addEventListener("scroll", onChange, { passive: true });
//   return () => window.removeEventListener("scroll", onChange);
// }
// const getScrolled = () => window.scrollY > 20;
// const getScrolledOnServer = () => false;

// /** Section label. Mono + tick — reads like a field header on a claim form. */
// function Eyebrow({ children }: { children: React.ReactNode }) {
//   return (
//     <p className="flex items-center gap-2 mb-4 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8A9AA4] dark:text-[#6B7B87]">
//       <span className="h-[3px] w-[3px] rounded-full bg-[#FFC717]" />
//       {children}
//     </p>
//   );
// }

// function Badge({ children }: { children: React.ReactNode }) {
//   return (
//     <span className="shrink-0 rounded-md border border-[#FFC717]/30 bg-[#FFC717]/12 px-1.5 py-px font-mono text-[9px] font-bold uppercase tracking-wider text-[#B98A00] dark:text-[#FFC717]">
//       {children}
//     </span>
//   );
// }

// /** One navigable row inside a panel. */
// function MenuRow({
//   href, label, description, icon: Icon, badge, onNavigate, compact = false,
// }: {
//   href: string; label: string; description?: string; icon: LucideIcon;
//   badge?: string | null; onNavigate: () => void; compact?: boolean;
// }) {
//   return (
//     <Link
//       href={href}
//       onClick={onNavigate}
//       className={`group relative flex items-start gap-3 rounded-xl outline-none transition-colors duration-150 ${ROW_HOVER} focus-visible:ring-2 focus-visible:ring-[#FFC717] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#242C33] ${compact ? "p-2.5" : "p-3"}`}
//     >
//       {/* hairline accent that grows in on hover */}
//       <span className="pointer-events-none absolute left-0 top-1/2 h-0 w-[2px] -translate-y-1/2 rounded-full bg-[#FFC717] transition-all duration-200 group-hover:h-[60%]" />

//       <span className="mt-px flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] border border-[#FFC717]/20 bg-gradient-to-br from-[#FFC717]/18 to-[#FFC717]/5 transition-all duration-200 group-hover:border-[#FFC717]/45 group-hover:from-[#FFC717]/30">
//         <Icon size={14} className="text-[#C99A00] dark:text-[#FFC717]" strokeWidth={2} />
//       </span>

//       <span className="min-w-0 flex-1">
//         <span className="flex items-center gap-2">
//           <span className="text-[13.5px] font-semibold leading-snug text-[#303841] transition-colors group-hover:text-[#1D2429] dark:text-[#EEEEEE] dark:group-hover:text-white">
//             {label}
//           </span>
//           {badge ? <Badge>{badge}</Badge> : null}
//         </span>
//         {description ? (
//           <span className="mt-0.5 block text-[11.5px] leading-relaxed text-[#728692] dark:text-[#7A8E98]">
//             {description}
//           </span>
//         ) : null}
//       </span>

//       <ArrowRight
//         size={13}
//         className="mt-1.5 shrink-0 -translate-x-1 text-[#FFC717] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
//       />
//     </Link>
//   );
// }

// /** Promo block in the right-hand rail. */
// function RailCard({
//   kicker, title, body, cta, href, onNavigate, tone = "accent",
// }: {
//   kicker: string; title: string; body: string; cta: string; href: string;
//   onNavigate: () => void; tone?: "accent" | "neutral";
// }) {
//   const accent = tone === "accent";
//   return (
//     <div
//       className={`relative overflow-hidden rounded-2xl border p-4 ${
//         accent
//           ? "border-[#FFC717]/25 bg-gradient-to-br from-[#FFC717]/14 via-[#FFC717]/6 to-transparent"
//           : `${HAIRLINE} bg-[#F5F6F7] dark:bg-[#2B333B]`
//       }`}
//     >
//       {accent && (
//         <span className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#FFC717]/20 blur-2xl" />
//       )}
//       <div className="relative">
//         <div className={`mb-2 font-mono text-[9px] font-bold uppercase tracking-[0.18em] ${accent ? "text-[#B98A00] dark:text-[#FFC717]" : "text-[#8A9AA4] dark:text-[#6B7B87]"}`}>
//           {kicker}
//         </div>
//         <div className="mb-1 text-[13.5px] font-bold leading-snug text-[#303841] dark:text-white">{title}</div>
//         <p className="mb-3 text-[11.5px] leading-relaxed text-[#728692] dark:text-[#7A8E98]">{body}</p>
//         <Link
//           href={href}
//           onClick={onNavigate}
//           className="group inline-flex items-center gap-1.5 text-[11.5px] font-bold text-[#B98A00] outline-none transition-colors hover:text-[#303841] focus-visible:ring-2 focus-visible:ring-[#FFC717] dark:text-[#FFC717] dark:hover:text-white"
//         >
//           {cta}
//           <ArrowRight size={11} className="transition-transform duration-200 group-hover:translate-x-0.5" />
//         </Link>
//       </div>
//     </div>
//   );
// }

// /* ─────────────────────────────────────────────────────────────
//    Navbar
//    ───────────────────────────────────────────────────────────── */

// export default function Navbar({ onDark = false }: { onDark?: boolean }) {
//   const [mobileOpen, setMobileOpen]   = useState(false);
//   const [activeMenu, setActiveMenu]   = useState<MenuKey>(null);
//   const [hovered, setHovered]         = useState<MenuKey>(null);
//   const [mobileSection, setMobileSection] = useState<MenuKey>("solutions");

//   const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
//   const { theme, toggle } = useTheme();
//   const pathname = usePathname();
//   const reduceMotion = useReducedMotion();

//   const scrolled = useSyncExternalStore(subscribeToScroll, getScrolled, getScrolledOnServer);

//   /* Escape closes whatever is open */
//   useEffect(() => {
//     const onKey = (e: KeyboardEvent) => {
//       if (e.key !== "Escape") return;
//       setActiveMenu(null);
//       setMobileOpen(false);
//     };
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, []);

//   /* Lock body scroll while the mobile sheet is open */
//   useEffect(() => {
//     if (!mobileOpen) return;
//     const prev = document.body.style.overflow;
//     document.body.style.overflow = "hidden";
//     return () => { document.body.style.overflow = prev; };
//   }, [mobileOpen]);

//   /* Close everything on route change. This is React's "adjust state during
//      render" pattern rather than an effect, so it doesn't cascade renders. */
//   const [lastPath, setLastPath] = useState(pathname);
//   if (pathname !== lastPath) {
//     setLastPath(pathname);
//     setActiveMenu(null);
//     setMobileOpen(false);
//   }

//   useEffect(() => () => { if (closeTimer.current) clearTimeout(closeTimer.current); }, []);

//   const openMenu = useCallback((key: MenuKey) => {
//     if (closeTimer.current) clearTimeout(closeTimer.current);
//     setActiveMenu(key);
//     setHovered(key);
//   }, []);

//   const closeMenu = useCallback(() => {
//     if (closeTimer.current) clearTimeout(closeTimer.current);
//     closeTimer.current = setTimeout(() => { setActiveMenu(null); setHovered(null); }, 160);
//   }, []);

//   const closeNow = useCallback(() => {
//     if (closeTimer.current) clearTimeout(closeTimer.current);
//     setActiveMenu(null);
//     setHovered(null);
//   }, []);

//   /* On a dark hero the transparent bar needs light content; once scrolled it goes solid, so revert. */
//   const light = onDark && !scrolled && !activeMenu;

//   const panel = triggers.find((t) => t.key === activeMenu);

//   const listStagger: Variants = {
//     hidden: {},
//     show: reduceMotion ? {} : { transition: { staggerChildren: 0.025, delayChildren: 0.04 } },
//   };

//   const itemIn: Variants = {
//     hidden: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 },
//     show: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.22, ease: EASE } },
//   };

//   return (
//     <header
//       className="fixed inset-x-0 top-0 z-50"
//       style={{ fontFamily: "var(--font-helvatica-neue)" }}
//     >
//       {/* Scrim — dims the page so an open panel reads as elevated */}
//       <AnimatePresence>
//         {activeMenu && (
//           <motion.button
//             aria-hidden="true"
//             tabIndex={-1}
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.2 }}
//             onClick={closeNow}
//             className="fixed inset-0 z-0 cursor-default bg-[#141A1F]/25 backdrop-blur-[2px]"
//           />
//         )}
//       </AnimatePresence>

//       {/* ── Bar ── */}
//       <div className={`relative z-10 px-4 transition-all duration-300 sm:px-6 lg:px-8 ${scrolled || activeMenu ? "pt-2.5" : "pt-0"}`}>
//         <nav
//           className={`mx-auto flex h-16 max-w-[1340px] items-center justify-between px-4 transition-all duration-300 sm:px-5 ${
//             scrolled || activeMenu
//               ? `rounded-2xl border ${HAIRLINE} bg-white/85 shadow-[0_10px_36px_-14px_rgba(20,26,31,0.28)] backdrop-blur-xl dark:bg-[#242C33]/85 dark:shadow-[0_10px_36px_-12px_rgba(0,0,0,0.6)]`
//               : "rounded-2xl border border-transparent bg-transparent"
//           }`}
//         >
//           {/* Logo */}
//           <Link
//             href="/"
//             className="flex shrink-0 items-center rounded-lg outline-none transition-transform duration-200 hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-[#FFC717] focus-visible:ring-offset-4 focus-visible:ring-offset-transparent"
//             aria-label="Valerion Health — Home"
//           >
//             {light ? (
//               /* eslint-disable-next-line @next/next/no-img-element */
//               <img src={LOGO_DARK} alt="Valerion Health" width={150} height={30} className="h-8 w-auto object-contain" draggable={false} />
//             ) : (
//               <>
//                 {/* eslint-disable-next-line @next/next/no-img-element */}
//                 <img src={LOGO_LIGHT} alt="Valerion Health" width={150} height={30} className="block h-8 w-auto object-contain dark:hidden" draggable={false} />
//                 {/* eslint-disable-next-line @next/next/no-img-element */}
//                 <img src={LOGO_DARK} alt="" aria-hidden="true" width={150} height={30} className="hidden h-8 w-auto object-contain dark:block" draggable={false} />
//               </>
//             )}
//           </Link>

//           {/* Desktop links — a single pill slides between items */}
//           <div className="hidden items-center md:flex" onMouseLeave={() => { setHovered(null); closeMenu(); }}>
//             {triggers.map((t) => {
//               const isOpen = activeMenu === t.key;
//               const isCurrent = pathname?.startsWith(t.match);
//               return (
//                 <div key={t.key} className="relative" onMouseEnter={() => openMenu(t.key)}>
//                   {(hovered === t.key || isOpen) && (
//                     <motion.span
//                       layoutId="nav-pill"
//                       transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
//                       className={`absolute inset-0 rounded-full ${light ? "bg-white/15" : "bg-[#303841]/[0.06] dark:bg-white/[0.08]"}`}
//                     />
//                   )}
//                   <button
//                     type="button"
//                     aria-expanded={isOpen}
//                     aria-haspopup="true"
//                     onFocus={() => openMenu(t.key)}
//                     onClick={() => (isOpen ? closeNow() : openMenu(t.key))}
//                     className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[14px] font-medium outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[#FFC717] ${
//                       light
//                         ? isOpen ? "text-white" : "text-white/85 hover:text-white"
//                         : isOpen || isCurrent
//                           ? "text-[#303841] dark:text-white"
//                           : "text-[#3A4750] hover:text-[#303841] dark:text-[#B0BFC8] dark:hover:text-white"
//                     }`}
//                   >
//                     {t.label}
//                     <motion.span
//                       animate={{ rotate: isOpen ? 180 : 0 }}
//                       transition={{ duration: reduceMotion ? 0 : 0.2 }}
//                       className="inline-flex"
//                     >
//                       <ChevronDown size={13} strokeWidth={2.5} className={isOpen ? "text-[#FFC717]" : "opacity-60"} />
//                     </motion.span>
//                     {/* current-section tick */}
//                     {isCurrent && !isOpen && (
//                       <span className={`absolute inset-x-3.5 bottom-1 h-[2px] rounded-full ${light ? "bg-white/70" : "bg-[#FFC717]"}`} />
//                     )}
//                   </button>
//                 </div>
//               );
//             })}

//             <Link
//               href="/contact"
//               className={`ml-1 rounded-full px-3.5 py-2 text-[14px] font-medium outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[#FFC717] ${
//                 light ? "text-white/85 hover:text-white" : "text-[#3A4750] hover:text-[#303841] dark:text-[#B0BFC8] dark:hover:text-white"
//               }`}
//             >
//               Contact
//             </Link>
//           </div>

//           {/* Right side */}
//           <div className="hidden items-center gap-2 md:flex">
//             <button
//               onClick={toggle}
//               aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
//               className={`rounded-full p-2.5 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[#FFC717] ${
//                 light
//                   ? "bg-white/10 text-white hover:bg-white/20"
//                   : "bg-[#303841]/[0.05] text-[#3A4750] hover:bg-[#FFC717]/18 hover:text-[#B98A00] dark:bg-white/[0.06] dark:text-[#A0B0BA] dark:hover:text-[#FFC717]"
//               }`}
//             >
//               <AnimatePresence mode="wait" initial={false}>
//                 <motion.span
//                   key={theme}
//                   initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
//                   animate={{ opacity: 1, rotate: 0, scale: 1 }}
//                   exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
//                   transition={{ duration: reduceMotion ? 0 : 0.18 }}
//                   className="inline-flex"
//                 >
//                   {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
//                 </motion.span>
//               </AnimatePresence>
//             </button>

//             <Link
//               href="/contact#demo"
//               className="group relative overflow-hidden rounded-full bg-[#FFC717] px-5 py-2.5 text-[13.5px] font-bold text-[#1D2429] outline-none transition-all duration-200 hover:shadow-[0_8px_24px_-6px_rgba(255,199,23,0.65)] focus-visible:ring-2 focus-visible:ring-[#FFC717] focus-visible:ring-offset-2 active:scale-[0.98]"
//             >
//               {/* sheen */}
//               <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
//               <span className="relative flex items-center gap-1.5">
//                 Get started free
//                 <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-0.5" />
//               </span>
//             </Link>
//           </div>

//           {/* Mobile controls */}
//           <div className="flex items-center gap-1.5 md:hidden">
//             <button
//               onClick={toggle}
//               aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
//               className={`rounded-full p-2.5 transition-colors duration-200 ${
//                 light ? "bg-white/10 text-white" : "bg-[#303841]/[0.05] text-[#3A4750] dark:bg-white/[0.06] dark:text-[#A0B0BA]"
//               }`}
//             >
//               {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
//             </button>
//             <button
//               onClick={() => setMobileOpen((v) => !v)}
//               aria-label={mobileOpen ? "Close menu" : "Open menu"}
//               aria-expanded={mobileOpen}
//               className={`rounded-full p-2 transition-colors duration-200 ${
//                 light ? "text-white hover:bg-white/10" : "text-[#303841] hover:bg-[#303841]/[0.05] dark:text-white dark:hover:bg-white/[0.06]"
//               }`}
//             >
//               <AnimatePresence mode="wait" initial={false}>
//                 <motion.span
//                   key={mobileOpen ? "close" : "open"}
//                   initial={{ rotate: -90, opacity: 0 }}
//                   animate={{ rotate: 0, opacity: 1 }}
//                   exit={{ rotate: 90, opacity: 0 }}
//                   transition={{ duration: reduceMotion ? 0 : 0.15 }}
//                   className="inline-flex"
//                 >
//                   {mobileOpen ? <X size={22} /> : <Menu size={22} />}
//                 </motion.span>
//               </AnimatePresence>
//             </button>
//           </div>
//         </nav>

//         {/* ── Mega menu panel ── */}
//         <AnimatePresence>
//           {panel && (
//             <div
//               className="absolute left-1/2 top-full z-10 hidden -translate-x-1/2 px-4 md:block"
//               onMouseEnter={() => openMenu(panel.key)}
//               onMouseLeave={closeMenu}
//             >
//               <motion.div
//                 key={panel.key}
//                 initial={{ opacity: 0, y: -8, scale: 0.985 }}
//                 animate={{ opacity: 1, y: 0, scale: 1 }}
//                 exit={{ opacity: 0, y: -8, scale: 0.985 }}
//                 transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE }}
//                 style={{ width: `min(${panel.width}px, calc(100vw - 32px))` }}
//                 className={`mt-2 overflow-hidden rounded-[22px] border ${HAIRLINE} bg-white/97 shadow-[0_28px_60px_-20px_rgba(20,26,31,0.32)] backdrop-blur-2xl dark:bg-[#242C33]/97 dark:shadow-[0_28px_64px_-18px_rgba(0,0,0,0.72)]`}
//               >
//                 {/* hairline of brand colour along the top edge */}
//                 <span className="block h-[2px] w-full bg-gradient-to-r from-transparent via-[#FFC717] to-transparent opacity-70" />

//                 <motion.div variants={listStagger} initial="hidden" animate="show">
//                   {/* ══ SOLUTIONS ══ */}
//                   {panel.key === "solutions" && (
//                     <div className="grid grid-cols-[1fr_290px]">
//                       <div className="p-6">
//                         <Eyebrow>What we do</Eyebrow>
//                         <div className="grid grid-cols-2 gap-0.5">
//                           {solutions.map((s) => (
//                             <motion.div key={s.href} variants={itemIn}>
//                               <MenuRow {...s} onNavigate={closeNow} />
//                             </motion.div>
//                           ))}
//                         </div>
//                         <div className={`mt-4 border-t pt-4 ${HAIRLINE}`}>
//                           <Link href="/solutions" onClick={closeNow} className="group inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#728692] transition-colors hover:text-[#B98A00] dark:text-[#7A8E98] dark:hover:text-[#FFC717]">
//                             View all solutions
//                             <ArrowRight size={11} className="transition-transform group-hover:translate-x-0.5" />
//                           </Link>
//                         </div>
//                       </div>

//                       <aside className={`flex flex-col justify-between border-l ${HAIRLINE} bg-[#FAFBFB] p-6 dark:bg-[#212930]`}>
//                         <div>
//                           <Eyebrow>Why Valerion</Eyebrow>
//                           <ul className="flex flex-col gap-3">
//                             {[
//                               ["99.7%", "coding accuracy, guaranteed"],
//                               ["24 hr", "turnaround on submissions"],
//                               ["SOC 2", "HIPAA & ISO 27001 certified"],
//                               ["No lock-in", "month-to-month, cancel anytime"],
//                             ].map(([stat, rest]) => (
//                               <li key={stat} className="flex items-baseline gap-2.5">
//                                 <span className="font-mono text-[11px] font-bold tracking-tight text-[#B98A00] dark:text-[#FFC717]">{stat}</span>
//                                 <span className="text-[12px] leading-snug text-[#3A4750] dark:text-[#B0BFC8]">{rest}</span>
//                               </li>
//                             ))}
//                           </ul>
//                         </div>
//                         <div className="mt-6">
//                           <RailCard
//                             kicker="New"
//                             title="Meet NextCode.Ai"
//                             body="Our coding engine reads clinical docs and predicts codes — with its reasoning attached."
//                             cta="See how it works"
//                             href="/solutions/nextcode-ai"
//                             onNavigate={closeNow}
//                           />
//                         </div>
//                       </aside>
//                     </div>
//                   )}

//                   {/* ══ WHO WE SERVE ══ */}
//                   {panel.key === "whoweserve" && (
//                     <div className="grid grid-cols-[1fr_1fr_300px]">
//                       <div className="p-6">
//                         <Eyebrow>By organization</Eyebrow>
//                         <div className="flex flex-col gap-0.5">
//                           {byOrg.map((o) => (
//                             <motion.div key={o.href} variants={itemIn}>
//                               <Link
//                                 href={o.href}
//                                 onClick={closeNow}
//                                 className={`group relative flex items-center gap-3 rounded-xl p-2.5 outline-none transition-colors duration-150 ${ROW_HOVER} focus-visible:ring-2 focus-visible:ring-[#FFC717]`}
//                               >
//                                 <span className="flex h-8 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[#303841]/12 bg-[#303841] font-mono text-[10px] font-bold tracking-tight text-[#FFC717] transition-all duration-200 group-hover:bg-[#FFC717] group-hover:text-[#303841] dark:border-white/10 dark:bg-[#3D4853]">
//                                   {o.tier}
//                                 </span>
//                                 <span className="text-[13.5px] font-semibold leading-snug text-[#303841] dark:text-[#EEEEEE]">{o.label}</span>
//                                 <ArrowRight size={13} className="ml-auto shrink-0 -translate-x-1 text-[#FFC717] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
//                               </Link>
//                             </motion.div>
//                           ))}
//                         </div>
//                       </div>

//                       <div className={`border-l ${HAIRLINE} p-6`}>
//                         <Eyebrow>By focus area</Eyebrow>
//                         <div className="flex flex-col gap-0.5">
//                           {byFocus.map((f) => (
//                             <motion.div key={f.href} variants={itemIn}>
//                               <MenuRow {...f} onNavigate={closeNow} compact />
//                             </motion.div>
//                           ))}
//                         </div>
//                       </div>

//                       <aside className={`flex flex-col justify-center border-l ${HAIRLINE} bg-[#FAFBFB] p-6 dark:bg-[#212930]`}>
//                         <RailCard
//                           kicker="Not sure where you fit?"
//                           title="Every model, tailored to you"
//                           body="Tell us about your organization and we'll map the right coding, delivery, and technology mix to your goals."
//                           cta="Talk to an expert"
//                           href="/contact"
//                           onNavigate={closeNow}
//                         />
//                       </aside>
//                     </div>
//                   )}

//                   {/* ══ RESOURCES ══ */}
//                   {panel.key === "resources" && (
//                     <div className="grid grid-cols-[1fr_310px]">
//                       <div className="p-6">
//                         <Eyebrow>Tools &amp; content</Eyebrow>
//                         <div className="grid grid-cols-2 gap-0.5">
//                           {resourcesTools.map((r) => (
//                             <motion.div key={r.href} variants={itemIn}>
//                               <MenuRow {...r} onNavigate={closeNow} />
//                             </motion.div>
//                           ))}
//                         </div>

//                         <div className={`mt-5 border-t pt-5 ${HAIRLINE}`}>
//                           <Eyebrow>Proof</Eyebrow>
//                           <div className="grid grid-cols-2 gap-0.5">
//                             {socialProof.map((r) => (
//                               <motion.div key={r.href} variants={itemIn}>
//                                 <MenuRow {...r} onNavigate={closeNow} compact />
//                               </motion.div>
//                             ))}
//                           </div>
//                         </div>
//                       </div>

//                       <aside className={`flex flex-col justify-center border-l ${HAIRLINE} bg-[#FAFBFB] p-6 dark:bg-[#212930]`}>
//                         <RailCard
//                           kicker="New for 2026"
//                           title="2026 CPT & ICD-10 updates"
//                           body="Every CMS code change for the new year, in one reference guide. Free, no form."
//                           cta="Download the guide"
//                           href="/resources/cpt-icd10-2026"
//                           onNavigate={closeNow}
//                         />
//                       </aside>
//                     </div>
//                   )}

//                   {/* ══ COMPANY ══ */}
//                   {panel.key === "company" && (
//                     <div className="grid grid-cols-[1fr_290px]">
//                       <div className="p-6">
//                         <Eyebrow>Who we are</Eyebrow>
//                         <div className="grid grid-cols-2 gap-0.5">
//                           {company.map((c) => (
//                             <motion.div key={c.href} variants={itemIn}>
//                               <MenuRow {...c} onNavigate={closeNow} />
//                             </motion.div>
//                           ))}
//                         </div>
//                       </div>

//                       <aside className={`flex flex-col gap-3 border-l ${HAIRLINE} bg-[#FAFBFB] p-6 dark:bg-[#212930]`}>
//                         <RailCard
//                           kicker="We're hiring"
//                           title="Build the future of RCM"
//                           body="We're growing fast. Come work with a team redefining how healthcare manages revenue."
//                           cta="View open roles"
//                           href="/company/careers"
//                           onNavigate={closeNow}
//                         />
//                         <RailCard
//                           tone="neutral"
//                           kicker="Recent news"
//                           title="Valerion launches NextCode.Ai"
//                           body="Our AI-assisted coding engine is now available for health systems and physician groups."
//                           cta="Read more"
//                           href="/company/news"
//                           onNavigate={closeNow}
//                         />
//                       </aside>
//                     </div>
//                   )}
//                 </motion.div>
//               </motion.div>
//             </div>
//           )}
//         </AnimatePresence>
//       </div>

//       {/* ── Mobile sheet ── */}
//       <AnimatePresence>
//         {mobileOpen && (
//           <motion.div
//             initial={{ opacity: 0, y: -12 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -12 }}
//             transition={{ duration: reduceMotion ? 0 : 0.24, ease: EASE }}
//             className={`relative z-10 mx-4 mt-2 max-h-[calc(100vh-6rem)] overflow-y-auto overscroll-contain rounded-2xl border ${HAIRLINE} bg-white/97 shadow-[0_24px_56px_-18px_rgba(20,26,31,0.35)] backdrop-blur-2xl dark:bg-[#242C33]/97 md:hidden`}
//           >
//             <div className="p-3">
//               {(
//                 [
//                   { key: "solutions",  label: "Solutions",    items: solutions },
//                   { key: "whoweserve", label: "Who We Serve", items: [...byOrg.map((o) => ({ ...o, description: `Tier ${o.tier.slice(1)}` })), ...byFocus] },
//                   { key: "resources",  label: "Resources",    items: [...resourcesTools, ...socialProof] },
//                   { key: "company",    label: "Company",      items: company },
//                 ] as { key: Exclude<MenuKey, null>; label: string; items: { label: string; href: string; icon: LucideIcon; description?: string; badge?: string | null }[] }[]
//               ).map((group) => {
//                 const open = mobileSection === group.key;
//                 return (
//                   <div key={group.key} className={`border-b last:border-b-0 ${HAIRLINE}`}>
//                     <button
//                       onClick={() => setMobileSection(open ? null : group.key)}
//                       aria-expanded={open}
//                       className="flex w-full items-center justify-between px-2 py-3.5 text-left"
//                     >
//                       <span className="text-[15px] font-semibold text-[#303841] dark:text-[#EEEEEE]">{group.label}</span>
//                       <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: reduceMotion ? 0 : 0.2 }} className="inline-flex">
//                         <ChevronDown size={16} className={open ? "text-[#FFC717]" : "text-[#8A9AA4]"} />
//                       </motion.span>
//                     </button>

//                     <AnimatePresence initial={false}>
//                       {open && (
//                         <motion.div
//                           initial={{ height: 0, opacity: 0 }}
//                           animate={{ height: "auto", opacity: 1 }}
//                           exit={{ height: 0, opacity: 0 }}
//                           transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE }}
//                           className="overflow-hidden"
//                         >
//                           <div className="pb-2">
//                             {group.items.map((item) => (
//                               <Link
//                                 key={item.href}
//                                 href={item.href}
//                                 onClick={() => setMobileOpen(false)}
//                                 className={`group flex items-center gap-3 rounded-xl px-2 py-2.5 ${ROW_HOVER}`}
//                               >
//                                 <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#FFC717]/20 bg-[#FFC717]/10">
//                                   <item.icon size={12} className="text-[#C99A00] dark:text-[#FFC717]" />
//                                 </span>
//                                 <span className="text-[13.5px] text-[#3A4750] dark:text-[#B0BFC8]">{item.label}</span>
//                                 {item.badge ? <span className="ml-auto"><Badge>{item.badge}</Badge></span> : null}
//                               </Link>
//                             ))}
//                           </div>
//                         </motion.div>
//                       )}
//                     </AnimatePresence>
//                   </div>
//                 );
//               })}

//               <div className="mt-3 flex flex-col gap-2 px-2 pb-1">
//                 <Link href="/contact" onClick={() => setMobileOpen(false)} className="py-2 text-[14px] font-medium text-[#3A4750] dark:text-[#B0BFC8]">
//                   Contact
//                 </Link>
//                 <Link
//                   href="/contact#demo"
//                   onClick={() => setMobileOpen(false)}
//                   className="flex items-center justify-center gap-1.5 rounded-full bg-[#FFC717] px-5 py-3 text-[14px] font-bold text-[#1D2429] transition-colors hover:bg-[#F0B900]"
//                 >
//                   Get started free
//                   <ArrowRight size={14} />
//                 </Link>
//               </div>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// }


"use client";

import { useState, useEffect, useRef, useCallback, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu, X, ChevronDown, Sun, Moon, ArrowRight,
  Sparkles, Database, Code2, FileCheck, ShieldCheck, FileText, TrendingUp, BarChart3,
  UserCheck, FileSearch, Receipt,
  DollarSign, Stethoscope, Users, Building, Building2,
  ClipboardCheck, Zap,
  BookOpen, GraduationCap, Star,
  Info, Users2, Award, Briefcase, Heart, Newspaper,
  type LucideIcon,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion, type Variants } from "framer-motion";
import { useTheme } from "./ThemeProvider";

/* Brand logo (per-theme) — sourced from the landing page */
const LOGO_LIGHT = "https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1784035968322%3A0.368070313513583.png";
const LOGO_DARK  = "https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1784033234719%3A0.4788670856336841.png";

type NavLink = {
  label: string;
  description?: string;
  icon: LucideIcon;
  href: string;
  badge?: string | null;
};

/* ── Solutions › Platform (standalone products) ── */
const solutionsPlatform: NavLink[] = [
  { label: "NextCode.Ai", description: "AI-powered medical coding engine", icon: Sparkles, href: "/solutions/nextcode-ai", badge: "AI"  },
  { label: "EDM",         description: "Electronic Data Management",       icon: Database, href: "/solutions/edm",         badge: "New" },
];

/* ── Solutions › Front of the revenue cycle ── */
const solutionsPatientAccess: NavLink[] = [
  {
    label: "Patient Access & Pre-Encounter",
    description: "Eligibility, benefits & prior authorization",
    icon: UserCheck,
    href: "/solutions/patient-access",
    badge: null,
  },
];

/* ── Solutions › Coding & Auditing ── */
const codingAuditing: { label: string; href: string; icon: LucideIcon; items: NavLink[] } = {
  label: "Coding & Auditing",
  href: "/solutions/coding-auditing",
  icon: FileSearch,
  items: [
    { label: "Medical Coding",         description: "Facility, professional & denial coding", icon: Code2,       href: "/solutions/medical-coding",  badge: null },
    { label: "Auditing Solutions",     description: "Quality assurance & compliance reviews", icon: ShieldCheck, href: "/solutions/auditing",        badge: null },
    { label: "Clinical Documentation", description: "CDI programs · documentation gaps",      icon: FileText,    href: "/solutions/cdi",             badge: null },
    { label: "Risk Adjustment & HCC",  description: "HCC coding for payors & providers",      icon: TrendingUp,  href: "/solutions/risk-adjustment", badge: null },
  ],
};

/* ── Solutions › Billing & Collections ── */
const billingCollections: { label: string; href: string; icon: LucideIcon; items: NavLink[] } = {
  label: "Billing & Collections",
  href: "/solutions/billing-collections",
  icon: Receipt,
  items: [
    { label: "Billing Solutions", description: "Charge capture through collections", icon: FileCheck, href: "/solutions/billing",   badge: null },
    { label: "RCM Analytics",     description: "Revenue integrity & analytics",      icon: BarChart3, href: "/solutions/analytics", badge: null },
  ],
};

/* ── Who We Serve — By Organization ── */
const byOrg = [
  { tier: "T1", label: "Health Systems & Hospitals",            href: "/who-we-serve/health-systems-and-hospitals",             icon: Building2   },
  { tier: "T2", label: "Physician Groups & Medical Practices",  href: "/who-we-serve/physician-groups-and-medical-practices",   icon: Users       },
  { tier: "T3", label: "Ambulatory & Outpatient Organizations", href: "/who-we-serve/ambulatory-and-outpatient-organizations",  icon: Building    },
  { tier: "T4", label: "Specialty Practices",                   href: "/who-we-serve/specialty-practices",                      icon: Stethoscope },
];

/* ── Who We Serve — By Focus Areas ── */
const byFocus: NavLink[] = [
  { label: "Quality Focus",          icon: ClipboardCheck, href: "/who-we-serve/quality"          },
  { label: "Productivity Focus",     icon: Zap,            href: "/who-we-serve/productivity"     },
  { label: "Compliance Focus",       icon: ShieldCheck,    href: "/who-we-serve/compliance"       },
  { label: "Revenue Recovery Focus", icon: DollarSign,     href: "/who-we-serve/revenue-recovery" },
];

/* ── Resources — Tools & Content ── */
const resourcesTools: NavLink[] = [
  { label: "2026 CPT/ICD-10 Codes",  description: "Updated code sets & mapping guides",     icon: BookOpen,       badge: "2026", href: "/resources/cpt-icd10-2026"         },
  { label: "Coding Accuracy Sample", description: "A real accuracy report from our coders", icon: ClipboardCheck, badge: null,   href: "/resources/coding-accuracy-sample" },
  { label: "Glossary & Education",   description: "RCM terminology & coding guides",        icon: GraduationCap,  badge: null,   href: "/resources/glossary"               },
];

/* ── Resources — Social Proof ── */
const socialProof: NavLink[] = [
  { label: "Client Testimonials", description: "What our clients say",          icon: Star,     href: "/resources/testimonials" },
  { label: "Case Studies",        description: "Real outcomes we've delivered", icon: FileText, href: "/resources/case-studies" },
];

/* ── Company ── */
const company: NavLink[] = [
  { label: "About",        description: "Our story, mission, and team",          icon: Info,      href: "/about-us"             },
  { label: "Leadership",   description: "The leaders driving our vision",        icon: Users2,    href: "/company/leadership"   },
  { label: "Certificates", description: "Our compliance & security credentials", icon: Award,     href: "/company/certificates" },
  { label: "Careers",      description: "Join a team redefining RCM",            icon: Briefcase, href: "/company/careers"      },
  { label: "Culture",      description: "How we work and what we value",         icon: Heart,     href: "/company/culture"      },
  { label: "Company News", description: "Announcements, partnerships & press",   icon: Newspaper, href: "/company/news"         },
];

type MenuKey = "solutions" | "whoweserve" | "resources" | "company" | null;

const triggers: { key: Exclude<MenuKey, null>; label: string; match: string; width: number }[] = [
  { key: "solutions",  label: "Solutions",    match: "/solutions",    width: 1200 },
  { key: "whoweserve", label: "Who We Serve", match: "/who-we-serve", width: 980  },
  { key: "resources",  label: "Resources",    match: "/resources",    width: 900  },
  { key: "company",    label: "Company",      match: "/company",      width: 860  },
];

/* ─────────────────────────────────────────────────────────────
   Shared bits
   ───────────────────────────────────────────────────────────── */

const HAIRLINE = "border-black/[0.07] dark:border-white/[0.08]";
const ROW_HOVER = "hover:bg-[#303841]/[0.035] dark:hover:bg-white/[0.045]";
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* Scroll position is external state, so it's read through useSyncExternalStore
   rather than mirrored into React state from inside an effect. */
function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}
const getScrolled = () => window.scrollY > 20;
const getScrolledOnServer = () => false;

/** Section label. Mono + tick — reads like a field header on a claim form. */
function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 mb-4 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8A9AA4] dark:text-[#6B7B87]">
      <span className="h-[3px] w-[3px] rounded-full bg-[#FFC717]" />
      {children}
    </p>
  );
}

/** Same label, but the group itself is a page — so it's clickable. */
function EyebrowLink({ href, children, onNavigate }: { href: string; children: React.ReactNode; onNavigate: () => void }) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className="group mb-4 flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8A9AA4] outline-none transition-colors hover:text-[#B98A00] focus-visible:ring-2 focus-visible:ring-[#FFC717] dark:text-[#6B7B87] dark:hover:text-[#FFC717]"
    >
      <span className="h-[3px] w-[3px] rounded-full bg-[#FFC717]" />
      {children}
      <ArrowRight size={10} className="-translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
    </Link>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="shrink-0 rounded-md border border-[#FFC717]/30 bg-[#FFC717]/12 px-1.5 py-px font-mono text-[9px] font-bold uppercase tracking-wider text-[#B98A00] dark:text-[#FFC717]">
      {children}
    </span>
  );
}

/** One navigable row inside a panel. */
function MenuRow({
  href, label, description, icon: Icon, badge, onNavigate, compact = false,
}: {
  href: string; label: string; description?: string; icon: LucideIcon;
  badge?: string | null; onNavigate: () => void; compact?: boolean;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={`group relative flex items-start gap-3 rounded-xl outline-none transition-colors duration-150 ${ROW_HOVER} focus-visible:ring-2 focus-visible:ring-[#FFC717] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#242C33] ${compact ? "p-2.5" : "p-3"}`}
    >
      {/* hairline accent that grows in on hover */}
      <span className="pointer-events-none absolute left-0 top-1/2 h-0 w-[2px] -translate-y-1/2 rounded-full bg-[#FFC717] transition-all duration-200 group-hover:h-[60%]" />

      <span className="mt-px flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] border border-[#FFC717]/20 bg-gradient-to-br from-[#FFC717]/18 to-[#FFC717]/5 transition-all duration-200 group-hover:border-[#FFC717]/45 group-hover:from-[#FFC717]/30">
        <Icon size={14} className="text-[#C99A00] dark:text-[#FFC717]" strokeWidth={2} />
      </span>

      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <span className="text-[13.5px] font-semibold leading-snug text-[#303841] transition-colors group-hover:text-[#1D2429] dark:text-[#EEEEEE] dark:group-hover:text-white">
            {label}
          </span>
          {badge ? <Badge>{badge}</Badge> : null}
        </span>
        {description ? (
          <span className="mt-0.5 block text-[11.5px] leading-relaxed text-[#728692] dark:text-[#7A8E98]">
            {description}
          </span>
        ) : null}
      </span>

      <ArrowRight
        size={13}
        className="mt-1.5 shrink-0 -translate-x-1 text-[#FFC717] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
      />
    </Link>
  );
}

/** Promo block in the right-hand rail. */
function RailCard({
  kicker, title, body, cta, href, onNavigate, tone = "accent",
}: {
  kicker: string; title: string; body: string; cta: string; href: string;
  onNavigate: () => void; tone?: "accent" | "neutral";
}) {
  const accent = tone === "accent";
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border p-4 ${
        accent
          ? "border-[#FFC717]/25 bg-gradient-to-br from-[#FFC717]/14 via-[#FFC717]/6 to-transparent"
          : `${HAIRLINE} bg-[#F5F6F7] dark:bg-[#2B333B]`
      }`}
    >
      {accent && (
        <span className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#FFC717]/20 blur-2xl" />
      )}
      <div className="relative">
        <div className={`mb-2 font-mono text-[9px] font-bold uppercase tracking-[0.18em] ${accent ? "text-[#B98A00] dark:text-[#FFC717]" : "text-[#8A9AA4] dark:text-[#6B7B87]"}`}>
          {kicker}
        </div>
        <div className="mb-1 text-[13.5px] font-bold leading-snug text-[#303841] dark:text-white">{title}</div>
        <p className="mb-3 text-[11.5px] leading-relaxed text-[#728692] dark:text-[#7A8E98]">{body}</p>
        <Link
          href={href}
          onClick={onNavigate}
          className="group inline-flex items-center gap-1.5 text-[11.5px] font-bold text-[#B98A00] outline-none transition-colors hover:text-[#303841] focus-visible:ring-2 focus-visible:ring-[#FFC717] dark:text-[#FFC717] dark:hover:text-white"
        >
          {cta}
          <ArrowRight size={11} className="transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}

/* Mobile list item — `child` indents the sub-pages of a group. */
type MobileItem = NavLink & { child?: boolean };

const mobileSolutions: MobileItem[] = [
  ...solutionsPlatform,
  ...solutionsPatientAccess,
  { label: codingAuditing.label, icon: codingAuditing.icon, href: codingAuditing.href },
  ...codingAuditing.items.map((i) => ({ ...i, child: true })),
  { label: billingCollections.label, icon: billingCollections.icon, href: billingCollections.href },
  ...billingCollections.items.map((i) => ({ ...i, child: true })),
];

/* ─────────────────────────────────────────────────────────────
   Navbar
   ───────────────────────────────────────────────────────────── */

export default function Navbar({ onDark = false }: { onDark?: boolean }) {
  const [mobileOpen, setMobileOpen]   = useState(false);
  const [activeMenu, setActiveMenu]   = useState<MenuKey>(null);
  const [hovered, setHovered]         = useState<MenuKey>(null);
  const [mobileSection, setMobileSection] = useState<MenuKey>("solutions");

  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { theme, toggle } = useTheme();
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  const scrolled = useSyncExternalStore(subscribeToScroll, getScrolled, getScrolledOnServer);

  /* Escape closes whatever is open */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setActiveMenu(null);
      setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* Lock body scroll while the mobile sheet is open */
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [mobileOpen]);

  /* Close everything on route change. This is React's "adjust state during
     render" pattern rather than an effect, so it doesn't cascade renders. */
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setActiveMenu(null);
    setMobileOpen(false);
  }

  useEffect(() => () => { if (closeTimer.current) clearTimeout(closeTimer.current); }, []);

  const openMenu = useCallback((key: MenuKey) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveMenu(key);
    setHovered(key);
  }, []);

  const closeMenu = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => { setActiveMenu(null); setHovered(null); }, 160);
  }, []);

  const closeNow = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveMenu(null);
    setHovered(null);
  }, []);

  /* On a dark hero the transparent bar needs light content; once scrolled it goes solid, so revert. */
  const light = onDark && !scrolled && !activeMenu;

  const panel = triggers.find((t) => t.key === activeMenu);

  const listStagger: Variants = {
    hidden: {},
    show: reduceMotion ? {} : { transition: { staggerChildren: 0.025, delayChildren: 0.04 } },
  };

  const itemIn: Variants = {
    hidden: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 },
    show: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.22, ease: EASE } },
  };

  return (
    <header
      className="fixed inset-x-0 top-0 z-50"
      style={{ fontFamily: "var(--font-helvatica-neue)" }}
    >
      {/* Scrim — dims the page so an open panel reads as elevated */}
      <AnimatePresence>
        {activeMenu && (
          <motion.button
            aria-hidden="true"
            tabIndex={-1}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeNow}
            className="fixed inset-0 z-0 cursor-default bg-[#141A1F]/25 backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>

      {/* ── Bar ── */}
      <div className={`relative z-10 px-4 transition-all duration-300 sm:px-6 lg:px-8 ${scrolled || activeMenu ? "pt-2.5" : "pt-0"}`}>
        <nav
          className={`mx-auto flex h-16 max-w-[1340px] items-center justify-between px-4 transition-all duration-300 sm:px-5 ${
            scrolled || activeMenu
              ? `rounded-2xl border ${HAIRLINE} bg-white/85 shadow-[0_10px_36px_-14px_rgba(20,26,31,0.28)] backdrop-blur-xl dark:bg-[#242C33]/85 dark:shadow-[0_10px_36px_-12px_rgba(0,0,0,0.6)]`
              : "rounded-2xl border border-transparent bg-transparent"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center rounded-lg outline-none transition-transform duration-200 hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-[#FFC717] focus-visible:ring-offset-4 focus-visible:ring-offset-transparent"
            aria-label="Valerion Health — Home"
          >
            {light ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={LOGO_DARK} alt="Valerion Health" width={150} height={30} className="h-8 w-auto object-contain" draggable={false} />
            ) : (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={LOGO_LIGHT} alt="Valerion Health" width={150} height={30} className="block h-8 w-auto object-contain dark:hidden" draggable={false} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={LOGO_DARK} alt="" aria-hidden="true" width={150} height={30} className="hidden h-8 w-auto object-contain dark:block" draggable={false} />
              </>
            )}
          </Link>

          {/* Desktop links — a single pill slides between items */}
          <div className="hidden items-center md:flex" onMouseLeave={() => { setHovered(null); closeMenu(); }}>
            {triggers.map((t) => {
              const isOpen = activeMenu === t.key;
              const isCurrent =
                pathname?.startsWith(t.match) ||
                (t.key === "company" && pathname?.startsWith("/about-us"));
              return (
                <div key={t.key} className="relative" onMouseEnter={() => openMenu(t.key)}>
                  {(hovered === t.key || isOpen) && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                      className={`absolute inset-0 rounded-full ${light ? "bg-white/15" : "bg-[#303841]/[0.06] dark:bg-white/[0.08]"}`}
                    />
                  )}
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onFocus={() => openMenu(t.key)}
                    onClick={() => (isOpen ? closeNow() : openMenu(t.key))}
                    className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[14px] font-medium outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[#FFC717] ${
                      light
                        ? isOpen ? "text-white" : "text-white/85 hover:text-white"
                        : isOpen || isCurrent
                          ? "text-[#303841] dark:text-white"
                          : "text-[#3A4750] hover:text-[#303841] dark:text-[#B0BFC8] dark:hover:text-white"
                    }`}
                  >
                    {t.label}
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.2 }}
                      className="inline-flex"
                    >
                      <ChevronDown size={13} strokeWidth={2.5} className={isOpen ? "text-[#FFC717]" : "opacity-60"} />
                    </motion.span>
                    {/* current-section tick */}
                    {isCurrent && !isOpen && (
                      <span className={`absolute inset-x-3.5 bottom-1 h-[2px] rounded-full ${light ? "bg-white/70" : "bg-[#FFC717]"}`} />
                    )}
                  </button>
                </div>
              );
            })}

            <Link
              href="/contact"
              className={`relative ml-1 rounded-full px-3.5 py-2 text-[14px] font-medium outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[#FFC717] ${
                light
                  ? pathname?.startsWith("/contact") ? "text-white bg-white/15" : "text-white/85 hover:text-white hover:bg-white/15"
                  : pathname?.startsWith("/contact")
                    ? "text-[#303841] dark:text-white bg-[#303841]/[0.06] dark:bg-white/[0.08]"
                    : "text-[#3A4750] hover:text-[#303841] dark:text-[#B0BFC8] dark:hover:text-white hover:bg-[#303841]/[0.06] dark:hover:bg-white/[0.08]"
              }`}
            >
              Contact Us
              {pathname?.startsWith("/contact") && (
                <span className={`absolute inset-x-3.5 bottom-1 h-[2px] rounded-full ${light ? "bg-white/70" : "bg-[#FFC717]"}`} />
              )}
            </Link>
          </div>

          {/* Right side */}
          <div className="hidden items-center gap-2 md:flex">
            <button
              onClick={toggle}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              className={`rounded-full p-2.5 outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[#FFC717] ${
                light
                  ? "bg-white/10 text-white hover:bg-white/20"
                  : "bg-[#303841]/[0.05] text-[#3A4750] hover:bg-[#FFC717]/18 hover:text-[#B98A00] dark:bg-white/[0.06] dark:text-[#A0B0BA] dark:hover:text-[#FFC717]"
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
                  transition={{ duration: reduceMotion ? 0 : 0.18 }}
                  className="inline-flex"
                >
                  {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                </motion.span>
              </AnimatePresence>
            </button>

            <Link
              href="/contact#demo"
              className="group relative overflow-hidden rounded-full bg-[#FFC717] px-5 py-2.5 text-[13.5px] font-bold text-[#1D2429] outline-none transition-all duration-200 hover:shadow-[0_8px_24px_-6px_rgba(255,199,23,0.65)] focus-visible:ring-2 focus-visible:ring-[#FFC717] focus-visible:ring-offset-2 active:scale-[0.98]"
            >
              {/* sheen */}
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative flex items-center gap-1.5">
                Get started free
                <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-1.5 md:hidden">
            <button
              onClick={toggle}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              className={`rounded-full p-2.5 transition-colors duration-200 ${
                light ? "bg-white/10 text-white" : "bg-[#303841]/[0.05] text-[#3A4750] dark:bg-white/[0.06] dark:text-[#A0B0BA]"
              }`}
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className={`rounded-full p-2 transition-colors duration-200 ${
                light ? "text-white hover:bg-white/10" : "text-[#303841] hover:bg-[#303841]/[0.05] dark:text-white dark:hover:bg-white/[0.06]"
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mobileOpen ? "close" : "open"}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.15 }}
                  className="inline-flex"
                >
                  {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </nav>

        {/* ── Mega menu panel ── */}
        <AnimatePresence>
          {panel && (
            <div
              className="absolute left-1/2 top-full z-10 hidden -translate-x-1/2 px-4 md:block"
              onMouseEnter={() => openMenu(panel.key)}
              onMouseLeave={closeMenu}
            >
              <motion.div
                key={panel.key}
                initial={{ opacity: 0, y: -8, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.985 }}
                transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE }}
                style={{ width: `min(${panel.width}px, calc(100vw - 32px))` }}
                className={`mt-2 overflow-hidden rounded-[22px] border ${HAIRLINE} bg-white/97 shadow-[0_28px_60px_-20px_rgba(20,26,31,0.32)] backdrop-blur-2xl dark:bg-[#242C33]/97 dark:shadow-[0_28px_64px_-18px_rgba(0,0,0,0.72)]`}
              >
                {/* hairline of brand colour along the top edge */}
                <span className="block h-[2px] w-full bg-gradient-to-r from-transparent via-[#FFC717] to-transparent opacity-70" />

                <motion.div variants={listStagger} initial="hidden" animate="show">
                  {/* ══ SOLUTIONS ══ */}
                  {panel.key === "solutions" && (
                    <div className="grid grid-cols-[1fr_1fr_1fr_300px]">

                      {/* Column 1 — products, then the front of the cycle */}
                      <div className="p-6">
                        <Eyebrow>Platform</Eyebrow>
                        <div className="flex flex-col gap-0.5">
                          {solutionsPlatform.map((s) => (
                            <motion.div key={s.href} variants={itemIn}>
                              <MenuRow {...s} onNavigate={closeNow} />
                            </motion.div>
                          ))}
                        </div>

                        <div className={`mt-5 border-t pt-5 ${HAIRLINE}`}>
                          <Eyebrow>Front of the cycle</Eyebrow>
                          <div className="flex flex-col gap-0.5">
                            {solutionsPatientAccess.map((s) => (
                              <motion.div key={s.href} variants={itemIn}>
                                <MenuRow {...s} onNavigate={closeNow} />
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Column 2 — Coding & Auditing */}
                      <div className={`border-l ${HAIRLINE} p-6`}>
                        <EyebrowLink href={codingAuditing.href} onNavigate={closeNow}>
                          {codingAuditing.label}
                        </EyebrowLink>
                        <div className="flex flex-col gap-0.5">
                          {codingAuditing.items.map((s) => (
                            <motion.div key={s.href} variants={itemIn}>
                              <MenuRow {...s} onNavigate={closeNow} />
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* Column 3 — Billing & Collections */}
                      <div className={`border-l ${HAIRLINE} p-6`}>
                        <EyebrowLink href={billingCollections.href} onNavigate={closeNow}>
                          {billingCollections.label}
                        </EyebrowLink>
                        <div className="flex flex-col gap-0.5">
                          {billingCollections.items.map((s) => (
                            <motion.div key={s.href} variants={itemIn}>
                              <MenuRow {...s} onNavigate={closeNow} />
                            </motion.div>
                          ))}
                        </div>

                        <div className={`mt-5 border-t pt-5 ${HAIRLINE}`}>
                          <Link href="/solutions" onClick={closeNow} className="group inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#728692] transition-colors hover:text-[#B98A00] dark:text-[#7A8E98] dark:hover:text-[#FFC717]">
                            View all solutions
                            <ArrowRight size={11} className="transition-transform group-hover:translate-x-0.5" />
                          </Link>
                        </div>
                      </div>

                      {/* Rail */}
                      <aside className={`flex flex-col justify-between border-l ${HAIRLINE} bg-[#FAFBFB] p-6 dark:bg-[#212930]`}>
                        <div>
                          <Eyebrow>Why Valerion</Eyebrow>
                          <ul className="flex flex-col gap-3">
                            {[
                              ["99.7%", "coding accuracy, guaranteed"],
                              ["24 hr", "turnaround on submissions"],
                              ["SOC 2", "HIPAA & ISO 27001 certified"],
                              ["No lock-in", "month-to-month, cancel anytime"],
                            ].map(([stat, rest]) => (
                              <li key={stat} className="flex items-baseline gap-2.5">
                                <span className="font-mono text-[11px] font-bold tracking-tight text-[#B98A00] dark:text-[#FFC717]">{stat}</span>
                                <span className="text-[12px] leading-snug text-[#3A4750] dark:text-[#B0BFC8]">{rest}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="mt-6">
                          <RailCard
                            kicker="New"
                            title="Meet NextCode.Ai"
                            body="Our coding engine reads clinical docs and predicts codes — with its reasoning attached."
                            cta="See how it works"
                            href="/solutions/nextcode-ai"
                            onNavigate={closeNow}
                          />
                        </div>
                      </aside>
                    </div>
                  )}

                  {/* ══ WHO WE SERVE ══ */}
                  {panel.key === "whoweserve" && (
                    <div className="grid grid-cols-[1fr_1fr_300px]">
                      <div className="p-6">
                        <Eyebrow>By organization</Eyebrow>
                        <div className="flex flex-col gap-0.5">
                          {byOrg.map((o) => (
                            <motion.div key={o.href} variants={itemIn}>
                              <Link
                                href={o.href}
                                onClick={closeNow}
                                className={`group relative flex items-center gap-3 rounded-xl p-2.5 outline-none transition-colors duration-150 ${ROW_HOVER} focus-visible:ring-2 focus-visible:ring-[#FFC717]`}
                              >
                                <span className="flex h-8 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[#303841]/12 bg-[#303841] font-mono text-[10px] font-bold tracking-tight text-[#FFC717] transition-all duration-200 group-hover:bg-[#FFC717] group-hover:text-[#303841] dark:border-white/10 dark:bg-[#3D4853]">
                                  {o.tier}
                                </span>
                                <span className="text-[13.5px] font-semibold leading-snug text-[#303841] dark:text-[#EEEEEE]">{o.label}</span>
                                <ArrowRight size={13} className="ml-auto shrink-0 -translate-x-1 text-[#FFC717] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                              </Link>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      <div className={`border-l ${HAIRLINE} p-6`}>
                        <Eyebrow>By focus area</Eyebrow>
                        <div className="flex flex-col gap-0.5">
                          {byFocus.map((f) => (
                            <motion.div key={f.href} variants={itemIn}>
                              <MenuRow {...f} onNavigate={closeNow} compact />
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      <aside className={`flex flex-col justify-center border-l ${HAIRLINE} bg-[#FAFBFB] p-6 dark:bg-[#212930]`}>
                        <RailCard
                          kicker="Not sure where you fit?"
                          title="Every model, tailored to you"
                          body="Tell us about your organization and we'll map the right coding, delivery, and technology mix to your goals."
                          cta="Talk to an expert"
                          href="/contact"
                          onNavigate={closeNow}
                        />
                      </aside>
                    </div>
                  )}

                  {/* ══ RESOURCES ══ */}
                  {panel.key === "resources" && (
                    <div className="grid grid-cols-[1fr_310px]">
                      <div className="p-6">
                        <Eyebrow>Tools &amp; content</Eyebrow>
                        <div className="grid grid-cols-2 gap-0.5">
                          {resourcesTools.map((r) => (
                            <motion.div key={r.href} variants={itemIn}>
                              <MenuRow {...r} onNavigate={closeNow} />
                            </motion.div>
                          ))}
                        </div>

                        <div className={`mt-5 border-t pt-5 ${HAIRLINE}`}>
                          <Eyebrow>Social proof</Eyebrow>
                          <div className="grid grid-cols-2 gap-0.5">
                            {socialProof.map((r) => (
                              <motion.div key={r.href} variants={itemIn}>
                                <MenuRow {...r} onNavigate={closeNow} compact />
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <aside className={`flex flex-col justify-center border-l ${HAIRLINE} bg-[#FAFBFB] p-6 dark:bg-[#212930]`}>
                        <RailCard
                          kicker="New for 2026"
                          title="2026 CPT & ICD-10 updates"
                          body="Every CMS code change for the new year, in one reference guide. Free, no form."
                          cta="Download the guide"
                          href="/resources/cpt-icd10-2026"
                          onNavigate={closeNow}
                        />
                      </aside>
                    </div>
                  )}

                  {/* ══ COMPANY ══ */}
                  {panel.key === "company" && (
                    <div className="grid grid-cols-[1fr_290px]">
                      <div className="p-6">
                        <Eyebrow>Who we are</Eyebrow>
                        <div className="grid grid-cols-2 gap-0.5">
                          {company.map((c) => (
                            <motion.div key={c.href} variants={itemIn}>
                              <MenuRow {...c} onNavigate={closeNow} />
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      <aside className={`flex flex-col gap-3 border-l ${HAIRLINE} bg-[#FAFBFB] p-6 dark:bg-[#212930]`}>
                        <RailCard
                          kicker="We're hiring"
                          title="Build the future of RCM"
                          body="We're growing fast. Come work with a team redefining how healthcare manages revenue."
                          cta="View open roles"
                          href="/company/careers"
                          onNavigate={closeNow}
                        />
                        <RailCard
                          tone="neutral"
                          kicker="Recent news"
                          title="Valerion launches NextCode.Ai"
                          body="Our AI-assisted coding engine is now available for health systems and physician groups."
                          cta="Read more"
                          href="/company/news"
                          onNavigate={closeNow}
                        />
                      </aside>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Mobile sheet ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: reduceMotion ? 0 : 0.24, ease: EASE }}
            className={`relative z-10 mx-4 mt-2 max-h-[calc(100vh-6rem)] overflow-y-auto overscroll-contain rounded-2xl border ${HAIRLINE} bg-white/97 shadow-[0_24px_56px_-18px_rgba(20,26,31,0.35)] backdrop-blur-2xl dark:bg-[#242C33]/97 md:hidden`}
          >
            <div className="p-3">
              {(
                [
                  { key: "solutions",  label: "Solutions",    items: mobileSolutions },
                  { key: "whoweserve", label: "Who We Serve", items: [...byOrg.map((o) => ({ ...o, description: `Tier ${o.tier.slice(1)}` })), ...byFocus] },
                  { key: "resources",  label: "Resources",    items: [...resourcesTools, ...socialProof] },
                  { key: "company",    label: "Company",      items: company },
                ] as { key: Exclude<MenuKey, null>; label: string; items: MobileItem[] }[]
              ).map((group) => {
                const open = mobileSection === group.key;
                return (
                  <div key={group.key} className={`border-b last:border-b-0 ${HAIRLINE}`}>
                    <button
                      onClick={() => setMobileSection(open ? null : group.key)}
                      aria-expanded={open}
                      className="flex w-full items-center justify-between px-2 py-3.5 text-left"
                    >
                      <span className="text-[15px] font-semibold text-[#303841] dark:text-[#EEEEEE]">{group.label}</span>
                      <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: reduceMotion ? 0 : 0.2 }} className="inline-flex">
                        <ChevronDown size={16} className={open ? "text-[#FFC717]" : "text-[#8A9AA4]"} />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: reduceMotion ? 0 : 0.22, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <div className="pb-2">
                            {group.items.map((item) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className={`group flex items-center gap-3 rounded-xl py-2.5 pr-2 ${ROW_HOVER} ${item.child ? `ml-4 border-l ${HAIRLINE} pl-4` : "px-2"}`}
                              >
                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#FFC717]/20 bg-[#FFC717]/10">
                                  <item.icon size={12} className="text-[#C99A00] dark:text-[#FFC717]" />
                                </span>
                                <span className={`text-[13.5px] ${item.child ? "text-[#3A4750] dark:text-[#B0BFC8]" : "font-medium text-[#303841] dark:text-[#EEEEEE]"}`}>
                                  {item.label}
                                </span>
                                {item.badge ? <span className="ml-auto"><Badge>{item.badge}</Badge></span> : null}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <div className="mt-3 flex flex-col gap-2 px-2 pb-1">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-2 py-2 text-[14px] font-medium transition-colors duration-150 ${ROW_HOVER} ${
                    pathname?.startsWith("/contact") ? "text-[#303841] dark:text-white" : "text-[#3A4750] dark:text-[#B0BFC8]"
                  }`}
                >
                  Contact Us
                </Link>
                <Link
                  href="/contact#demo"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-1.5 rounded-full bg-[#FFC717] px-5 py-3 text-[14px] font-bold text-[#1D2429] transition-colors hover:bg-[#F0B900]"
                >
                  Get started free
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}