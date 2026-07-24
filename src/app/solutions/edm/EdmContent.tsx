"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import {
  ArrowRight, ArrowDown, Check, ScanLine, FolderTree, Lock, Search, Workflow, Archive,
  Building2, Building, Stethoscope, Users, Activity, ClipboardList, RefreshCw, Hospital,
  Code2, FileCheck, ShieldCheck, FileText, BarChart3, FileWarning, Sparkles,
  Image as ImageIcon, Receipt, Landmark, UserRound, ClipboardCheck,
} from "lucide-react";
import SectionBadge from "@/components/SectionBadge";
import { HERO_IMAGE, MATTERS_IMAGE, WHY_IMAGES } from "./config";

const GOLD = "#E0B010"; // brand gold for check / positive marks (readable on yellow tint)
const ease = [0.22, 1, 0.36, 1] as const;

const challenges = [
  "Paper-based or fragmented document workflows",
  "Time-consuming document retrieval",
  "Duplicate or misplaced records",
  "Manual document processing",
  "Inconsistent document organization",
  "Compliance and record retention requirements",
  "Limited visibility across departments",
  "Delays in accessing patient and financial documentation",
  "Growing administrative workloads",
  "Inefficient collaboration between teams",
];

const solutions = [
  { icon: ScanLine,   title: "Digital Document Capture",        body: "Convert paper records and digital files into organized electronic documents, making information easier to access and manage." },
  { icon: FolderTree, title: "Intelligent Document Organization", body: "Categorize and organize documents using structured workflows that improve accessibility and reduce administrative effort." },
  { icon: Lock,       title: "Secure Document Storage",         body: "Maintain centralized, secure document repositories that support authorized access while helping organizations meet healthcare compliance requirements." },
  { icon: Search,     title: "Document Retrieval",              body: "Enable teams to quickly locate patient, billing, coding, and operational documents, improving productivity and reducing delays." },
  { icon: Workflow,   title: "Workflow Integration",            body: "Integrate document management into existing Revenue Cycle Management and Health Information Management workflows to improve operational efficiency and collaboration." },
  { icon: Archive,    title: "Record Management",               body: "Support document lifecycle management through structured retention, organization, and secure handling of healthcare records." },
];

const orgs = [
  { icon: Hospital,      label: "Hospitals" },
  { icon: Building2,     label: "Health Systems" },
  { icon: Stethoscope,   label: "Physician Practices" },
  { icon: Users,         label: "Multispecialty Groups" },
  { icon: Activity,      label: "Ambulatory Surgery Centers" },
  { icon: Building,      label: "Outpatient Facilities" },
  { icon: RefreshCw,     label: "Revenue Cycle Operations" },
  { icon: ClipboardList, label: "Health Information Management Departments" },
];

const results = [
  "Improve document accessibility",
  "Reduce manual administrative effort",
  "Streamline operational workflows",
  "Strengthen collaboration across departments",
  "Support compliance and record management",
  "Improve staff productivity",
  "Reduce document retrieval time",
  "Create a more efficient digital workplace",
];

const whyPoints = [
  {
    title: "Connected Workflows",
    body: "Effective document management is about more than storing files. It's about creating faster, more connected workflows that support patient care and operational excellence.",
  },
  {
    title: "Healthcare Expertise",
    body: "Valerion Health combines healthcare expertise with streamlined document management processes that help organizations improve accessibility, enhance collaboration, and reduce administrative complexity.",
  },
  {
    title: "Seamless Integration",
    body: "Our solutions integrate seamlessly into existing operations, helping healthcare teams work more efficiently without disrupting day-to-day activities.",
  },
];

const related = [
  { icon: Code2,       label: "Medical Coding Services",        href: "/solutions/medical-coding" },
  { icon: FileCheck,   label: "Billing Solutions",              href: "/solutions/billing" },
  { icon: ShieldCheck, label: "Auditing Solutions",             href: "/solutions/auditing" },
  { icon: FileText,    label: "Clinical Documentation Integrity", href: "/solutions/cdi" },
  { icon: BarChart3,   label: "Revenue Cycle Analytics",        href: "/solutions/analytics" },
];

/* ─────────────  Hero banner: unstructured docs → organized repository  ───────────── */
function HeroBanner({ reduce }: { reduce: boolean | null }) {
  const vertical = false;
  const papers = [
    { rot: -11, left: 0,  top: 10 },
    { rot: -1,  left: 26, top: 0 },
    { rot: 9,   left: 52, top: 12 },
  ];
  const folders = [
    { label: "Clinical", icon: Stethoscope },
    { label: "Billing",  icon: Receipt },
    { label: "Coding",   icon: Code2 },
    { label: "Payer",    icon: Landmark },
    { label: "Patient",  icon: UserRound },
    { label: "Audit",    icon: ClipboardCheck },
  ];

  const Caption = ({ children }: { children: React.ReactNode }) => (
    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#607882] dark:text-[#8EA0AA] text-center">{children}</span>
  );

  const Flow = ({ delay = 0 }: { delay?: number }) => (
    <div className="flex items-center justify-center shrink-0">
      {!vertical && (
        <div className="relative hidden sm:block w-10 lg:w-14 h-px bg-[#D4D4D4] dark:bg-[#445060]">
          {!reduce && (
            <motion.span className="absolute -top-[3px] w-1.5 h-1.5 rounded-full bg-[#FFC717]" style={{ boxShadow: "0 0 8px rgba(255,199,23,0.9)" }}
              animate={{ left: ["-8%", "100%"], opacity: [0, 1, 1, 0] }} transition={{ duration: 1.5, delay, repeat: Infinity, ease: "easeInOut" }} />
          )}
        </div>
      )}
      <ArrowDown size={16} className={`text-[#FFC717] ${vertical ? "" : "sm:hidden"}`} />
    </div>
  );

  return (
    <div
      className="relative rounded-3xl overflow-hidden border border-[#D4D4D4] dark:border-[#445060] bg-gradient-to-br from-[#EDEDED] to-[#FAFAFA] dark:from-[#2C353D] dark:to-[#343E48] px-6 py-9 sm:py-11"
      style={{ boxShadow: "0 20px 60px rgba(48,56,65,0.12)" }}
    >
      {/* ambience */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.05]" style={{ backgroundImage: "linear-gradient(rgba(245,197,24,1) 1px, transparent 1px), linear-gradient(90deg, rgba(245,197,24,1) 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(245,197,24,0.12) 0%, transparent 70%)" }} />

      {/* Compact, centred scene */}
      <div className={`relative flex items-center justify-center gap-4 sm:gap-5 lg:gap-7 max-w-3xl mx-auto ${vertical ? "flex-col" : "flex-col sm:flex-row"}`}>

        {/* Loose papers */}
        <div className="flex flex-col items-center gap-3 shrink-0">
          <div className="relative w-[152px] h-[128px]">
            {papers.map((p, i) => (
              <motion.div
                key={i}
                className="absolute w-[86px] h-[112px] rounded-lg border border-[#D4D4D4] dark:border-[#4A5760] bg-white dark:bg-[#3A4750] p-2.5"
                style={{ rotate: p.rot, left: p.left, top: p.top, boxShadow: "0 8px 22px rgba(48,56,65,0.18)" }}
                initial={{ opacity: 0, y: 16 }}
                animate={reduce ? { opacity: 1, y: 0 } : { opacity: 1, y: [-4, 4, -4] }}
                transition={reduce ? { duration: 0.5, delay: i * 0.12 } : { y: { duration: 4 + i, repeat: Infinity, ease: "easeInOut" }, opacity: { duration: 0.5, delay: i * 0.12 } }}
              >
                <div className="w-5 h-5 rounded bg-[#FFC717]/15 border border-[#FFC717]/30 flex items-center justify-center mb-2">
                  <FileWarning size={11} className="text-[#FFC717]" />
                </div>
                {[100, 74, 88, 58].map((w, k) => (
                  <div key={k} className="h-1.5 rounded-full bg-[#E4E4E4] dark:bg-[#4A5760] mb-1.5" style={{ width: `${w}%` }} />
                ))}
              </motion.div>
            ))}
          </div>
          <Caption>Unstructured documents</Caption>
        </div>

        <Flow />

        {/* Engine */}
        <div className="flex flex-col items-center gap-3 shrink-0">
          <motion.div
            className="w-14 h-14 rounded-2xl flex items-center justify-center bg-[#303841] dark:bg-[#FFC717]/15 border-2 border-[#FFC717]"
            animate={reduce ? {} : { boxShadow: ["0 0 0 rgba(255,199,23,0)", "0 0 26px rgba(255,199,23,0.5)", "0 0 0 rgba(255,199,23,0)"] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <Sparkles size={22} className="text-[#FFC717]" />
          </motion.div>
          <Caption>Valerion EDM</Caption>
        </div>

        <Flow delay={0.5} />

        {/* Organized repository */}
        <div className="flex flex-col items-center gap-3 shrink-0">
          <div className="grid grid-cols-3 gap-2">
            {folders.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.label}
                  title={f.label}
                  aria-label={f.label}
                  initial={{ opacity: 0, scale: 0.85, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08, ease }}
                  className="w-[74px] h-[58px] rounded-lg border border-[#E4E4E4] dark:border-[#445060] bg-white dark:bg-[#3A4750] flex flex-col items-center justify-center gap-1.5"
                  style={{ boxShadow: "0 4px 14px rgba(48,56,65,0.08)" }}
                >
                  <Icon size={19} className="text-[#FFC717]" />
                  <Check size={9} strokeWidth={4} style={{ color: GOLD }} />
                </motion.div>
              );
            })}
          </div>
          <Caption>Organized &amp; retrievable</Caption>
        </div>
      </div>
    </div>
  );
}

/* ─────────────  Scroll-driven timeline (the EDM signature animation)  ───────────── */
function SolutionsTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.6"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="relative max-w-3xl mx-auto">
      {/* rail */}
      <div className="absolute left-5 sm:left-7 top-2 bottom-2 w-[2px] bg-[#E4E4E4] dark:bg-[#445060]" />
      <motion.div
        className="absolute left-5 sm:left-7 top-2 bottom-2 w-[2px] origin-top"
        style={{ scaleY, background: "linear-gradient(180deg,#FFC717,#ffe066)" }}
      />

      <div className="flex flex-col gap-9">
        {solutions.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease }}
              className="relative pl-16 sm:pl-20"
            >
              {/* node */}
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.35, delay: 0.1, ease }}
                className="absolute left-0 top-0 w-10 h-10 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center bg-white dark:bg-[#2C353D] border-2 border-[#FFC717] z-10"
              >
                <Icon size={18} className="text-[#FFC717]" />
              </motion.div>

              <div className="flex items-center gap-2.5 mb-1.5">
                <span className="text-[11px] font-black text-[#FFC717] tabular-nums">0{i + 1}</span>
                <h3 className="text-lg sm:text-xl font-black text-[#303841] dark:text-white leading-snug">{s.title}</h3>
              </div>
              <p className="text-sm text-[#3A4750] dark:text-[#A0B0BA] leading-relaxed">{s.body}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────  Reusable image slot (real image or branded placeholder)  ───────────── */
function ImageHolder({
  src,
  ratio = "video",
  label = "Image",
  fill = false,
}: {
  src?: string;
  ratio?: "video" | "4/3" | "square";
  label?: string;
  /** Stretch to the parent's height (16:9 source cropped) instead of a fixed ratio. */
  fill?: boolean;
}) {
  const ar = ratio === "square" ? "aspect-square" : ratio === "4/3" ? "aspect-[4/3]" : "aspect-video";
  const size = fill ? "h-full min-h-[240px]" : ar;
  return (
    <div
      className={`relative w-full ${size} rounded-2xl overflow-hidden border border-[#E4E4E4] dark:border-[#445060] bg-gradient-to-br from-[#F5F5F5] to-white dark:from-[#2C353D] dark:to-[#3A4750]`}
      style={{ boxShadow: "0 24px 60px rgba(48,56,65,0.12)" }}
    >
      {src ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img src={src} alt={label} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
      ) : (
        <>
          <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "linear-gradient(rgba(48,56,65,1) 1px, transparent 1px), linear-gradient(90deg, rgba(48,56,65,1) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5">
            <ImageIcon size={32} className="text-[#B0BFC8] dark:text-[#607882]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#A0B0BA] dark:text-[#607882]">{label}</span>
          </div>
        </>
      )}
    </div>
  );
}

/* ─────────────  Related solutions — autoplay carousel  ───────────── */
function RelatedCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const reduce = useReducedMotion();

  const step = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const amount = card ? card.offsetWidth + 12 : el.clientWidth * 0.8;
    const max = el.scrollWidth - el.clientWidth;
    if (dir === 1 && el.scrollLeft >= max - 4) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir === -1 && el.scrollLeft <= 4) el.scrollTo({ left: max, behavior: "smooth" });
    else el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => { if (!paused.current) step(1); }, 3200);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <div className="relative">
      {/* edge fades */}
      <div className="absolute left-0 top-0 bottom-0 w-10 sm:w-16 z-10 bg-gradient-to-r from-[#F5F5F5] dark:from-[#3A4750] to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-10 sm:w-16 z-10 bg-gradient-to-l from-[#F5F5F5] dark:from-[#3A4750] to-transparent pointer-events-none" />

      {/* track */}
      <div
        ref={trackRef}
        onMouseEnter={() => { paused.current = true; }}
        onMouseLeave={() => { paused.current = false; }}
        className="flex gap-3 overflow-x-auto snap-x snap-mandatory scrollbar-hide px-1 py-1"
      >
        {related.map((r) => {
          const Icon = r.icon;
          return (
            <div key={r.href} data-card className="snap-start shrink-0 w-[74%] sm:w-[44%] lg:w-[30%] xl:w-[22.5%]">
              <Link
                href={r.href}
                className="group relative h-full min-h-[184px] flex flex-col items-center justify-center text-center gap-4 p-6 rounded-2xl border border-[#D4D4D4] dark:border-[#445060] bg-white dark:bg-[#303841] overflow-hidden hover:-translate-y-1.5 hover:border-[#FFC717]/60 hover:shadow-lg dark:hover:shadow-none transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC717] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F5F5] dark:focus-visible:ring-offset-[#3A4750]"
              >
                {/* yellow corner glow */}
                <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-[#FFC717]/10 blur-2xl group-hover:bg-[#FFC717]/25 transition-colors duration-300" />
                <span className="relative w-12 h-12 rounded-xl bg-[#FFC717]/15 border border-[#FFC717]/30 flex items-center justify-center group-hover:bg-[#FFC717] transition-colors duration-300">
                  <Icon size={20} className="text-[#E0B010] group-hover:text-black transition-colors duration-300" />
                </span>
                <span className="relative text-base font-bold text-[#303841] dark:text-white leading-snug">{r.label}</span>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────  Page  ───────────── */

export default function EdmContent() {
  const reduce = useReducedMotion();
  const marquee = [...orgs, ...orgs];
  const onImg = Boolean(HERO_IMAGE); // real photo → dark full-bleed treatment; else theme-aware placeholder

  return (
    <>
      {/* ══════════ HERO — full-bleed image (dark) / theme-aware placeholder ══════════ */}
      <section className={`relative flex items-center overflow-hidden min-h-[600px] md:min-h-[86vh] pt-28 pb-16 md:pb-20 ${onImg ? "" : "bg-white dark:bg-[#2C353D]"}`}>
        {onImg ? (
          <>
            <motion.img
              src={HERO_IMAGE} alt="" aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover"
              initial={reduce ? false : { scale: 1.08 }}
              animate={reduce ? {} : { scale: 1 }}
              transition={{ duration: 2, ease }}
            />
            {/* legibility overlay — even darkening for centred copy */}
            <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(44,53,61,0.74) 0%, rgba(44,53,61,0.58) 45%, rgba(44,53,61,0.82) 100%)" }} />
          </>
        ) : (
          <>
            {/* placeholder that follows the theme */}
            <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 60% at 20% 15%, rgba(245,197,24,0.10) 0%, transparent 60%)" }} />
            <div className="absolute inset-0 pointer-events-none opacity-[0.05]" style={{ backgroundImage: "linear-gradient(rgba(245,197,24,1) 1px, transparent 1px), linear-gradient(90deg, rgba(245,197,24,1) 1px, transparent 1px)", backgroundSize: "64px 64px" }} />
            <div className="absolute bottom-5 right-6 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#B0BFC8] dark:text-[#607882]">
              <ImageIcon size={16} /> Hero Image — add HERO_IMAGE
            </div>
          </>
        )}

        {/* content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="mb-6">
              <SectionBadge onDark={onImg}>Solutions · EDM</SectionBadge>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.12, ease }}
              className={`text-[clamp(2.4rem,5.4vw,4.25rem)] font-black leading-[1.03] tracking-tight mb-6 ${onImg ? "text-white" : "text-[#303841] dark:text-white"}`}>
              Electronic Data <span className="text-[#FFC717]">Management</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.26, ease }}
              className={`text-lg md:text-xl leading-relaxed mb-9 max-w-xl mx-auto ${onImg ? "text-white/85" : "text-[#3A4750] dark:text-[#C8D2D8]"}`}>
              Transform healthcare documents into organized, accessible, and actionable
              information — securely captured, managed, and retrieved across your organization.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.4, ease }}
              className="flex flex-wrap items-center justify-center gap-3">
              <Link href="/contact#demo" className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-base text-black bg-[#FFC717] hover:bg-[#e0b010] transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/60 focus-visible:ring-offset-2">
                Talk to an EDM Expert <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="#edm-solutions"
                className={`inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-base border-2 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC717] focus-visible:ring-offset-2 ${
                  onImg
                    ? "text-white border-white/40 hover:border-white hover:bg-white/10 focus-visible:ring-offset-transparent"
                    : "text-[#303841] border-[#303841]/25 hover:border-[#303841] hover:bg-[#303841]/[0.05] dark:text-white dark:border-white/40 dark:hover:border-white dark:hover:bg-white/10"
                }`}
              >
                See How It Works
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════ INTRO + ILLUSTRATION ══════════ */}
      <section className="py-20 md:py-28 bg-white dark:bg-[#303841]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, ease }}
            className="max-w-2xl mx-auto text-center mb-10">
            <p className="text-[15px] text-[#3A4750] dark:text-[#A0B0BA] leading-relaxed mb-4">
              Healthcare organizations manage thousands of clinical, financial, and administrative
              documents every day. Without an efficient document management strategy, critical
              information can become difficult to locate, slowing workflows, increasing
              administrative burden, and affecting patient care and revenue cycle performance.
            </p>
            <p className="text-[15px] text-[#3A4750] dark:text-[#A0B0BA] leading-relaxed">
              Valerion Health&apos;s Electronic Data Management (EDM) solutions help healthcare
              organizations securely capture, organize, manage, and retrieve documents, creating a
              more efficient and connected healthcare ecosystem.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.65, ease }}>
            <HeroBanner reduce={reduce} />
          </motion.div>
        </div>
      </section>

      {/* ══════════ WHY IT MATTERS ══════════ */}
      <section className="py-20 md:py-28 bg-[#F5F5F5] dark:bg-[#3A4750]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          {/* heading at top */}
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, ease }}
            className="text-center max-w-2xl mx-auto mb-12">
            <SectionBadge className="mb-4">Why It Matters</SectionBadge>
            <h2 className="text-3xl md:text-4xl font-black text-[#303841] dark:text-white leading-tight">
              Why Electronic Data <span className="text-[#FFC717]">Management Matters</span>
            </h2>
          </motion.div>

          {/* image left, text right */}
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-stretch">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}
              className="min-h-[240px]">
              <ImageHolder src={MATTERS_IMAGE} fill label="16 : 9 Image" />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1, ease }}
              className="border-l-2 border-[#FFC717]/50 pl-6">
              <p className="text-[15px] md:text-base text-[#3A4750] dark:text-[#A0B0BA] leading-relaxed mb-4">
                Every patient interaction generates valuable information. Managing these documents
                efficiently is essential for maintaining operational efficiency, supporting
                compliance, and improving collaboration across departments.
              </p>
              <p className="text-[15px] md:text-base text-[#3A4750] dark:text-[#A0B0BA] leading-relaxed">
                A centralized document management system enables healthcare teams to access the right
                information at the right time while reducing manual effort and improving workflow
                efficiency.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════ CHALLENGES — numbered "problem → solved" list ══════════ */}
      <section className="relative overflow-hidden py-20 md:py-28 bg-white dark:bg-[#303841]">
        {/* subtle yellow ambience so it doesn't read flat */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 45% at 50% 0%, rgba(245,197,24,0.09) 0%, transparent 62%)" }} />

        <div className="relative max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, ease }}
            className="text-center max-w-2xl mx-auto mb-12">
            <SectionBadge className="mb-4">The Problem</SectionBadge>
            <h2 className="text-3xl md:text-4xl font-black text-[#303841] dark:text-white leading-tight mb-3">
              Challenges We <span className="text-[#FFC717]">Help Solve</span>
            </h2>
            <p className="text-[#3A4750] dark:text-[#A0B0BA] text-base">
              Healthcare organizations often face document management challenges such as:
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto grid sm:grid-cols-2 sm:gap-x-12">
            {challenges.map((c, i) => (
              <motion.div
                key={c}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: (i % 5) * 0.08, ease }}
                className="group relative flex items-center gap-4 py-4 pl-3 -ml-3 rounded-lg hover:bg-[#FFC717]/[0.08] transition-colors"
              >
                {/* index → check on hover (the "we solve this" beat) */}
                <span className="relative w-8 h-8 shrink-0 flex items-center justify-center">
                  <span
                    className="absolute text-lg font-black tabular-nums text-[#FFC717] transition-all duration-300 group-hover:opacity-0 group-hover:scale-75"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="absolute flex items-center justify-center w-7 h-7 rounded-full opacity-0 scale-50 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100"
                    style={{ background: "rgba(255,199,23,0.16)", color: GOLD }}
                  >
                    <Check size={15} strokeWidth={3.5} />
                  </span>
                </span>

                <span className="text-[15px] text-[#3A4750] dark:text-[#B0BFC8] group-hover:text-[#303841] dark:group-hover:text-white transition-colors">
                  {c}
                </span>

                {/* divider — draws in from the left */}
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: (i % 5) * 0.08 + 0.15, ease }}
                  className="absolute left-0 right-0 bottom-0 h-px origin-left bg-[#E4E4E4] dark:bg-[#445060]"
                />
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center text-[13px] font-medium text-[#607882] dark:text-[#8EA0AA] mt-10"
          >
            <span className="hidden sm:inline">Hover any challenge — </span>Valerion Health resolves every one of these.
          </motion.p>
        </div>
      </section>

      {/* ══════════ OUR EDM SOLUTIONS — scroll timeline ══════════ */}
      <section id="edm-solutions" className="scroll-mt-24 py-20 md:py-28 bg-[#F5F5F5] dark:bg-[#3A4750]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, ease }}
            className="text-center max-w-2xl mx-auto mb-14">
            <SectionBadge className="mb-4">What We Do</SectionBadge>
            <h2 className="text-4xl md:text-5xl font-black text-[#303841] dark:text-white leading-tight">
              Our <span className="text-[#FFC717]">EDM Solutions</span>
            </h2>
          </motion.div>
          <SolutionsTimeline />
        </div>
      </section>

      {/* ══════════ DESIGNED FOR — marquee ══════════ */}
      <section className="py-20 md:py-28 bg-white dark:bg-[#303841] overflow-hidden">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, ease }}
          className="text-center max-w-2xl mx-auto mb-10 px-6 sm:px-8 lg:px-12">
          <SectionBadge className="mb-4">Built For</SectionBadge>
          <h2 className="text-3xl md:text-4xl font-black text-[#303841] dark:text-white leading-tight mb-3">
            Designed for Modern <span className="text-[#FFC717]">Healthcare Organizations</span>
          </h2>
          <p className="text-[#3A4750] dark:text-[#A0B0BA] text-base">
            Our Electronic Data Management solutions support:
          </p>
        </motion.div>

        {/* two marquee rows, opposite directions */}
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 z-10 bg-gradient-to-r from-white dark:from-[#303841] to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 z-10 bg-gradient-to-l from-white dark:from-[#303841] to-transparent pointer-events-none" />

          <div className="flex gap-3 w-max mb-3" style={reduce ? undefined : { animation: "marquee 34s linear infinite" }}>
            {marquee.map((o, i) => (
              <span key={`a${i}`} className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl border border-[#E4E4E4] dark:border-[#445060] bg-[#F7F7F7] dark:bg-[#3A4750] whitespace-nowrap">
                <o.icon size={15} className="text-[#FFC717] shrink-0" />
                <span className="text-sm font-semibold text-[#303841] dark:text-[#EEEEEE]">{o.label}</span>
              </span>
            ))}
          </div>
          <div className="flex gap-3 w-max" style={reduce ? undefined : { animation: "marquee 28s linear infinite reverse" }}>
            {marquee.map((o, i) => (
              <span key={`b${i}`} className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl border border-[#E4E4E4] dark:border-[#445060] bg-white dark:bg-[#2C353D] whitespace-nowrap">
                <o.icon size={15} className="text-[#FFC717] shrink-0" />
                <span className="text-sm font-semibold text-[#303841] dark:text-[#EEEEEE]">{o.label}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ WHY CHOOSE — column layout, divider-separated ══════════ */}
      <section className="py-20 md:py-28 bg-[#F5F5F5] dark:bg-[#3A4750]">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, ease }}
            className="text-center max-w-3xl mx-auto mb-14">
            <SectionBadge className="mb-4">Why Valerion</SectionBadge>
            <h2 className="text-3xl md:text-4xl font-black text-[#303841] dark:text-white leading-tight">
              Why Healthcare Organizations <span className="text-[#FFC717]">Choose Valerion Health</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5">
            {whyPoints.map((point, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: i * 0.12, ease }}
                className="group relative min-h-[260px] md:h-[300px] rounded-2xl overflow-hidden border border-[#E4E4E4] dark:border-[#445060]"
              >
                {/* background: image or branded gradient */}
                {WHY_IMAGES[i] ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={WHY_IMAGES[i]} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105" />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#2C353D] to-[#3A4750] transition-transform duration-[900ms] ease-out group-hover:scale-105">
                    <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "linear-gradient(rgba(245,197,24,1) 1px, transparent 1px), linear-gradient(90deg, rgba(245,197,24,1) 1px, transparent 1px)", backgroundSize: "34px 34px" }} />
                    <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 70% 60% at 50% 20%, rgba(255,199,23,0.14) 0%, transparent 65%)" }} />
                  </div>
                )}

                {/* readability overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10 transition-colors duration-300 group-hover:from-black/92 group-hover:via-black/60" />

                {/* content — title always shown, body expands on hover (always shown on mobile) */}
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <div className="text-4xl font-black text-[#FFC717] tabular-nums leading-none mb-3">0{i + 1}</div>
                  <h3 className="text-xl font-bold text-white">{point.title}</h3>
                  <div className="grid grid-rows-[1fr] md:grid-rows-[0fr] md:group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out">
                    <div className="overflow-hidden">
                      <p className="pt-2 text-sm text-white/80 leading-relaxed">{point.body}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ RESULTS — animated checklist ══════════ */}
      <section className="py-20 md:py-28 bg-white dark:bg-[#303841]">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, ease }}
            className="text-center max-w-2xl mx-auto mb-10">
            <SectionBadge className="mb-4">Outcomes</SectionBadge>
            <h2 className="text-3xl md:text-4xl font-black text-[#303841] dark:text-white leading-tight mb-3">
              The Results You <span className="text-[#FFC717]">Can Expect</span>
            </h2>
            <p className="text-[#3A4750] dark:text-[#A0B0BA] text-base">
              Our Electronic Data Management solutions help organizations:
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
            {results.map((r, i) => (
              <motion.div
                key={r}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.07, ease }}
                className="flex items-center gap-3 p-3.5 rounded-xl border border-[#E4E4E4] dark:border-[#445060] bg-[#F7F7F7] dark:bg-[#3A4750] hover:border-[#FFC717]/40 transition-colors"
              >
                <motion.span
                  initial={{ scale: 0, rotate: -90 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.35, delay: 0.1 + i * 0.07, ease }}
                  className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: "rgba(255,199,23,0.16)", color: GOLD }}
                >
                  <Check size={13} strokeWidth={3.5} />
                </motion.span>
                <span className="text-sm text-[#303841] dark:text-[#C8D2D8]">{r}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ RELATED SOLUTIONS ══════════ */}
      <section className="py-20 md:py-28 bg-[#F5F5F5] dark:bg-[#3A4750]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, ease }}
            className="text-center max-w-2xl mx-auto mb-10">
            <SectionBadge className="mb-4">Go Further</SectionBadge>
            <h2 className="text-3xl md:text-4xl font-black text-[#303841] dark:text-white leading-tight mb-3">
              Related <span className="text-[#FFC717]">Solutions</span>
            </h2>
            <p className="text-[#3A4750] dark:text-[#A0B0BA] text-base">
              Expand your digital operations with complementary Valerion Health services:
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, ease }}>
            <RelatedCarousel />
          </motion.div>
        </div>
      </section>

      {/* ══════════ CTA ══════════ */}
      <section className="py-20 md:py-28 bg-white dark:bg-[#303841]">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, ease }}
            className="relative rounded-3xl overflow-hidden px-6 sm:px-10 py-14 text-center border border-[#FFC717]/35 bg-[#FFFCF2] dark:bg-[#FFC717]/[0.05]">
            <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 70% at 50% 0%, rgba(245,197,24,0.14) 0%, transparent 65%)" }} />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-black text-[#303841] dark:text-white leading-tight mb-4">
                Modernize Your <span className="text-[#FFC717]">Document Management</span>
              </h2>
              <p className="text-[#3A4750] dark:text-[#A0B0BA] text-base leading-relaxed max-w-2xl mx-auto mb-3">
                Efficient document management supports better decisions, faster workflows, and
                stronger healthcare operations.
              </p>
              <p className="text-[#3A4750] dark:text-[#A0B0BA] text-base leading-relaxed max-w-2xl mx-auto mb-3">
                Partner with Valerion Health to simplify document management, improve operational
                efficiency, and build a more connected healthcare organization.
              </p>
              <p className="text-[#3A4750] dark:text-[#A0B0BA] text-base leading-relaxed max-w-2xl mx-auto mb-8">
                Connect with our team to learn how our Electronic Data Management solutions can
                support your organization.
              </p>
              <Link href="/contact#demo" className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#FFC717] text-black font-bold text-base hover:bg-[#e0b010] transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/60 focus-visible:ring-offset-2">
                Talk to an EDM Expert <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
