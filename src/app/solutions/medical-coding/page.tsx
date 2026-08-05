// "use client";

// import { useEffect, useRef, useState, type ReactNode } from "react";
// import Image from "next/image";

// /* ───────────────────────────────────────────────────────────────
//    Tokens carried over from the Valerion pages — same palette,
//    same faces. The layout system below is deliberately different.
//    ink #0f0f0f · yellow #ffce00 · deep #e0af00 · soft #fff8dc
//    black #0b0b0b · alt #F5F5F5 · line rgba(15,15,15,.14)
//    ─────────────────────────────────────────────────────────────── */
// const DISPLAY = "font-[family-name:Helvetica_Neue,Helvetica,Arial,sans-serif]";
// const BODY = "font-[family-name:Jost,ui-sans-serif,system-ui,sans-serif]";
// const MONO = "font-mono";
// const WRAP = "relative mx-auto w-full max-w-[1240px] px-[clamp(20px,5vw,72px)]";
// const LINE = "border-black/[0.14] dark:border-[#445060]";
// const EASE = "ease-[cubic-bezier(0.2,0.7,0.2,1)]";

// /* Literal delay classes so Tailwind's scanner keeps them. */
// const STAGGER = [
//   "", "delay-[60ms]", "delay-[120ms]", "delay-[180ms]", "delay-[240ms]",
//   "delay-[300ms]", "delay-[360ms]", "delay-[420ms]", "delay-[480ms]", "delay-[540ms]",
// ];

// /* ───────────────────────────────────────────────────────────────
//    Motion — IntersectionObserver flips Tailwind classes.
//    Reduced motion is handled by motion-reduce: variants.
//    ─────────────────────────────────────────────────────────────── */
// function useInView<T extends HTMLElement>() {
//   const ref = useRef<T>(null);
//   const [inView, setInView] = useState(false);

//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     const observer = new IntersectionObserver(
//       (entries) => {
//         if (!entries[0].isIntersecting) return;
//         setInView(true);
//         observer.disconnect();
//       },
//       { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
//     );
//     observer.observe(el);
//     return () => observer.disconnect();
//   }, []);

//   return { ref, inView };
// }

// type Variant = "up" | "left" | "right" | "scale" | "line";

// const VARIANTS: Record<Variant, { from: string; to: string; base: string }> = {
//   up:    { from: "translate-y-5 opacity-0",  to: "translate-y-0 opacity-100", base: "duration-700" },
//   left:  { from: "-translate-x-6 opacity-0", to: "translate-x-0 opacity-100", base: "duration-700" },
//   right: { from: "translate-x-6 opacity-0",  to: "translate-x-0 opacity-100", base: "duration-700" },
//   scale: { from: "scale-[0.97] opacity-0",   to: "scale-100 opacity-100",     base: "duration-[900ms]" },
//   line:  { from: "scale-x-0",                to: "scale-x-100",               base: "duration-[1100ms] origin-left" },
// };

// function Reveal({
//   children, delay = "", className = "", variant = "up",
// }: { children: ReactNode; delay?: string; className?: string; variant?: Variant }) {
//   const { ref, inView } = useInView<HTMLDivElement>();
//   const v = VARIANTS[variant];
//   return (
//     <div
//       ref={ref}
//       className={`transition-all ${v.base} ${EASE} motion-reduce:!translate-x-0 motion-reduce:!translate-y-0 motion-reduce:!scale-100 motion-reduce:!opacity-100 motion-reduce:transition-none ${
//         inView ? v.to : v.from
//       } ${delay} ${className}`}
//     >
//       {children}
//     </div>
//   );
// }

// /* ─────────────────────────────────────────────────────────────── */

// function Tag({ children, tone = "ink" }: { children: ReactNode; tone?: "ink" | "light" | "yellow" }) {
//   const color =
//     tone === "light" ? "text-white/50" : tone === "yellow" ? "text-[#e0af00]" : "text-black/45 dark:text-[#8EA0AA]";
//   return (
//     <span className={`${MONO} text-[10px] font-semibold uppercase tracking-[0.18em] ${color}`}>
//       {children}
//     </span>
//   );
// }

// function Diamond({ size = "sm", hollow = false, tone = "yellow" }: { size?: "sm" | "md"; hollow?: boolean; tone?: "yellow" | "ink" }) {
//   const box = size === "md" ? "h-3 w-3" : "h-[7px] w-[7px]";
//   const fill = tone === "ink" ? "bg-[#0f0f0f]" : "bg-[#ffce00]";
//   return (
//     <span
//       aria-hidden="true"
//       className={`shrink-0 rotate-45 ${box} ${hollow ? "border border-black/30 bg-transparent" : fill}`}
//     />
//   );
// }

// function Btn({ href, children, tone = "ink" }: { href: string; children: ReactNode; tone?: "ink" | "yellow" }) {
//   const skin =
//     tone === "yellow"
//       ? "border-[#ffce00] bg-[#ffce00] text-[#0f0f0f] hover:border-white hover:bg-white"
//       : "border-[#0f0f0f] bg-[#0f0f0f] text-white hover:border-[#ffce00] hover:bg-[#ffce00] hover:text-[#0f0f0f]";
//   return (
//     <a
//       href={href}
//       className={`${DISPLAY} group relative inline-flex items-center gap-3 overflow-hidden rounded-sm border-[1.5px] px-[1.6rem] py-[0.95rem] text-[0.92rem] font-semibold tracking-[0.01em] transition-all duration-[250ms] hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-14px_rgba(15,15,15,0.5)] ${skin}`}
//     >
//       <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
//       <span className="relative">{children}</span>
//       <span aria-hidden="true" className="relative transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
//     </a>
//   );
// }

// /* ───────────────────────────────────────────────────────────────
//    Content
//    ─────────────────────────────────────────────────────────────── */

// const CODE_SETS = ["ICD-10-CM", "ICD-10-PCS", "CPT", "HCPCS", "DRG"];

// const STATIONS = [
//   { label: "Chart", note: "What the clinician documented", active: false },
//   { label: "Coding", note: "Where documentation becomes a claim", active: true },
//   { label: "Claim", note: "What the payer receives", active: false },
// ];

// const OUTCOMES = [
//   { label: "Paid, first pass", note: "The only acceptable outcome", win: true },
//   { label: "Delayed for review", note: "Cash sitting in a queue", win: false },
//   { label: "Denied outright", note: "Rework, appeal, or write-off", win: false },
// ];

// /** Cause → consequence. Not a sequence, so no numbering — it's a ledger. */
// const STAKES: [string, string][] = [
//   ["One unsupported E/M level", "A downcode that costs revenue on every visit like it."],
//   ["One missed diagnosis code", "A claim that underrepresents the care delivered."],
//   ["One unresolved claim edit", "A clean claim stuck in queue for weeks."],
//   ["One denial left unanalyzed", "A pattern that keeps repeating."],
// ];

// type Discipline = { title: string; covers: string[]; intro?: string; points: string[]; result: string };

// const DISCIPLINES: Discipline[] = [
//   {
//     title: "Inpatient & Outpatient Facility Coding",
//     covers: ["ICD-10-CM", "ICD-10-PCS", "CPT", "HCPCS", "DRG"],
//     intro:
//       "Facility coding carries its own rules, edit checks, and reimbursement logic — and it's unforgiving of shortcuts. Our coders are cross-trained across inpatient and outpatient settings, capturing the full clinical complexity of every encounter.",
//     points: [
//       "DRG-accurate inpatient coding aligned to ICD-10-CM and ICD-10-PCS",
//       "Precise outpatient and ambulatory coding across CPT and HCPCS",
//       "Specialty-trained coders that scale with patient volume",
//       "Reduced DNFB/DNFC exposure and fewer coding-related backlogs",
//     ],
//     result:
//       "Facility claims that reflect the true complexity of care delivered, submitted faster and with fewer errors.",
//   },
//   {
//     title: "Professional / Physician Coding",
//     covers: ["E/M leveling", "CPT", "Modifiers"],
//     intro:
//       "Evaluation & Management and procedural coding that matches what the physician actually documented — no more, and no less.",
//     points: [
//       "E/M coding aligned to current CMS and payer-specific guidelines",
//       "Procedure coding across a full range of specialties",
//       "Consistent, defensible coding that protects revenue and compliance",
//       "Support that scales from solo practices to multi-specialty groups",
//     ],
//     result:
//       "Physician claims coded to reflect the actual level and complexity of care provided, with fewer denials and fewer downcodes.",
//   },
//   {
//     title: "Coding Denial Analysis & Management",
//     covers: ["Root cause", "Payer", "Coder", "Claim type"],
//     intro:
//       "Denials tied to coding errors get traced to their source — not simply resubmitted and forgotten.",
//     points: [
//       "Root-cause analysis of coding-related denials, not just resubmission",
//       "Faster turnaround on denied and pending claims",
//       "Fewer repeat denials over time",
//       "Clear reporting on denial trends by payer, coder, and claim type",
//     ],
//     result:
//       "A measurable decline in coding-related denials, and a coding process that keeps improving instead of repeating the same mistakes.",
//   },
//   {
//     title: "Edit Resolution",
//     covers: ["NCCI", "MUE", "Payer-specific"],
//     intro:
//       "Claim and billing edits are one of the most common reasons clean claims stall before they're even submitted. We clear them quickly and accurately, so nothing sits in queue longer than it has to.",
//     points: [
//       "Rapid resolution of claim edits and billing edits",
//       "Reduced manual rework for your billing and coding staff",
//       "Faster time-to-submission and time-to-payment",
//       "Fewer claims held up in pre-submission review",
//     ],
//     result:
//       "Clean claims that move through submission without delay, and a billing team that isn't stuck untangling edits.",
//   },
// ];

// /* Reuses the specialty photography already in /public */
// const SPECIALTIES = [
//   { label: "Primary Care", image: "/Primary Care.jpg" },
//   { label: "Cardiology", image: "/Cardiology.jpg" },
//   { label: "Orthopedics", image: "/Orthopedics.jpg" },
//   { label: "Oncology", image: "/Oncology.jpg" },
//   { label: "Gastroenterology", image: "/Gastroenterology.jpg" },
//   { label: "Neurology", image: "/Neurology.jpg" },
//   { label: "Dermatology", image: "/Dermatology.jpg" },
//   { label: "Pediatrics", image: "/pediatrics.jpg" },
//   { label: "Surgery", image: "/Surgery.jpg" },
//   { label: "Behavioral Health", image: "/Behavioral Health.jpg" },
// ];

// const CHALLENGES = [
//   "Coding accuracy that varies by coder, department, or facility",
//   "E/M levels that don't match supporting documentation",
//   "Coding-related denials piling up with no process to resolve them",
//   "Claim edits slowing down clean claim submission",
//   "Coding backlogs during periods of high patient volume",
//   "Limited specialty-specific coding expertise in-house",
//   "Difficulty scaling coding operations as volume grows",
// ];

// /* ─────────────────────────────────────────────────────────────── */

// export default function MedicalCodingPage() {
//   return (
//     <div className={`${BODY} min-h-screen bg-white dark:bg-[#303841] text-[17px] font-normal leading-[1.68] text-[#0f0f0f] dark:text-[#EEEEEE] antialiased selection:bg-[#ffce00] selection:text-[#0f0f0f] max-[560px]:text-base`}>

//       {/* ══════════════ HERO ══════════════ */}
//       <section className="relative overflow-hidden bg-white dark:bg-[#303841]">
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(15,15,15,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(15,15,15,0.045)_1px,transparent_1px)] bg-[length:52px_52px] [-webkit-mask-image:radial-gradient(circle_at_18%_10%,black,transparent_70%)] [mask-image:radial-gradient(circle_at_18%_10%,black,transparent_70%)]"
//         />

//         <div className={`${WRAP} pb-[clamp(56px,8vw,96px)] pt-[clamp(64px,10vw,120px)]`}>
//           <div className="grid items-center gap-[clamp(40px,6vw,80px)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">

//             {/* copy */}
//             <div>
//               <Reveal>
//                 <div className="flex items-center gap-3">
//                   <Diamond />
//                   <Tag>Mid-cycle &nbsp;·&nbsp; Medical Coding</Tag>
//                 </div>
//               </Reveal>

//               <Reveal delay="delay-[80ms]">
//                 <h1 className={`${DISPLAY} mt-6 max-w-[14ch] text-[clamp(2.6rem,5.6vw,4.4rem)] font-bold leading-[0.98] tracking-[-0.04em]`}>
//                   Precision coding, from chart to claim.
//                 </h1>
//               </Reveal>

//               <Reveal delay="delay-[160ms]">
//                 <p className={`${DISPLAY} mt-7 border-t-[3px] border-[#ffce00] pt-5 text-[clamp(1.1rem,1.7vw,1.35rem)] font-semibold leading-[1.3] tracking-[-0.015em]`}>
//                   Certified coding across every claim type — inpatient, outpatient, and professional.
//                 </p>
//               </Reveal>

//               <Reveal delay="delay-[240ms]">
//                 <div className="mt-6 space-y-4 text-[1.02rem] leading-[1.75] text-black/65 dark:text-[#A0B0BA]">
//                   <p>
//                     Medical coding sits at the mid-cycle of revenue cycle management — the point
//                     where clinical documentation becomes a billable, compliant claim.
//                   </p>
//                   <p>
//                     Every code assigned determines whether that claim gets paid on the first pass,
//                     delayed for review, or denied outright. Our certified teams make sure it&apos;s
//                     the first outcome, every time.
//                   </p>
//                 </div>
//               </Reveal>

//               <Reveal delay="delay-[320ms]">
//                 <div className="mt-9">
//                   <Btn href="#talk">Talk to a coding specialist</Btn>
//                 </div>
//               </Reveal>

//               <Reveal delay="delay-[400ms]">
//                 <div className={`mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t ${LINE} pt-6`}>
//                   {CODE_SETS.map((c) => (
//                     <span key={c} className={`${MONO} text-[11px] font-semibold uppercase tracking-[0.14em] text-black/45 dark:text-[#8EA0AA] transition-colors duration-200 hover:text-[#0f0f0f] dark:hover:text-[#EEEEEE]`}>
//                       {c}
//                     </span>
//                   ))}
//                 </div>
//               </Reveal>
//             </div>

//             {/* image + floating claim card */}
//             <Reveal variant="scale" delay="delay-[200ms]" className="relative">
//               <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm shadow-[0_40px_80px_-40px_rgba(15,15,15,0.55)] max-lg:aspect-[16/11]">
//                 <Image
//                   src="/solution.jpg"
//                   alt="Certified coder reviewing a clinical chart before claim submission"
//                   fill
//                   sizes="(max-width: 1024px) 100vw, 46vw"
//                   className="object-cover transition-transform duration-[1200ms] hover:scale-[1.04]"
//                   priority
//                 />
//                 <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent" />
//                 <span aria-hidden="true" className="pointer-events-none absolute right-5 top-5 h-10 w-10 border-r-2 border-t-2 border-[#ffce00]" />
//               </div>

//               {/* the claim, moving through */}
//               <div className="absolute -bottom-6 left-4 w-[min(280px,80%)] border-l-[3px] border-[#ffce00] bg-white dark:bg-[#3A4750] p-5 shadow-[0_24px_50px_-20px_rgba(15,15,15,0.4)] lg:-left-10">
//                 <div className="flex items-center gap-2">
//                   <span className="relative flex h-2 w-2">
//                     <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ffce00] opacity-75 motion-reduce:animate-none" />
//                     <span className="relative inline-flex h-2 w-2 rounded-full bg-[#e0af00]" />
//                   </span>
//                   <Tag>Claim status</Tag>
//                 </div>
//                 <ul className="mt-3 space-y-2">
//                   {[
//                     ["Chart received", false],
//                     ["Coded & audited", false],
//                     ["Paid, first pass", true],
//                   ].map(([label, win]) => (
//                     <li key={String(label)} className="flex items-center gap-2.5">
//                       <Diamond tone={win ? "yellow" : "ink"} />
//                       <span className={`${DISPLAY} text-[0.86rem] font-semibold tracking-[-0.01em] ${win ? "text-[#0f0f0f] dark:text-[#EEEEEE]" : "text-black/50 dark:text-[#8EA0AA]"}`}>
//                         {label}
//                       </span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             </Reveal>
//           </div>
//         </div>
//       </section>

//       {/* ══════════════ THE TRACK ══════════════ */}
//       <section className={`border-y ${LINE} bg-[#F5F5F5] dark:bg-[#2C353D] py-[clamp(56px,8vw,96px)]`}>
//         <div className={WRAP}>
//           <Reveal>
//             <Tag>Where coding sits</Tag>
//           </Reveal>

//           {/* stations */}
//           <div className="relative mt-10">
//             <div className="absolute left-1 right-1 top-[5px] hidden sm:block">
//               <Reveal variant="line">
//                 <div className="h-px bg-black/[0.18] dark:bg-white/[0.18]" />
//               </Reveal>
//             </div>

//             <ol className="relative grid grid-cols-1 gap-7 sm:grid-cols-3 sm:gap-0">
//               {STATIONS.map((s, i) => (
//                 <Reveal key={s.label} delay={STAGGER[i + 1]}>
//                   <li className="flex gap-3 sm:block">
//                     {s.active ? (
//                       <span className="relative inline-flex h-3 w-3 shrink-0 items-center justify-center">
//                         <span aria-hidden="true" className="absolute h-3 w-3 rotate-45 animate-ping bg-[#ffce00] opacity-60 motion-reduce:animate-none" />
//                         <Diamond size="md" />
//                       </span>
//                     ) : (
//                       <Diamond hollow />
//                     )}
//                     <div className="sm:mt-5">
//                       <div className={`${DISPLAY} text-[1.1rem] font-bold tracking-[-0.015em] ${s.active ? "text-[#0f0f0f] dark:text-[#EEEEEE]" : "text-black/45 dark:text-[#8EA0AA]"}`}>
//                         {s.label}
//                       </div>
//                       <div className="mt-1 text-[0.88rem] leading-snug text-black/45 dark:text-[#8EA0AA]">{s.note}</div>
//                     </div>
//                   </li>
//                 </Reveal>
//               ))}
//             </ol>
//           </div>

//           {/* outcomes */}
//           <div className="mt-12 grid gap-6 sm:grid-cols-3 sm:gap-0">
//             {OUTCOMES.map((o, i) => (
//               <Reveal key={o.label} delay={STAGGER[i + 1]}>
//                 <div
//                   className={`group h-full pt-4 transition-all duration-300 ${
//                     o.win ? "border-t-2 border-[#0f0f0f] dark:border-[#EEEEEE]" : `border-t ${LINE} sm:pl-6`
//                   }`}
//                 >
//                   <div className={`${MONO} flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] ${o.win ? "text-black/55 dark:text-[#A0B0BA]" : "text-black/35 dark:text-[#7A8E98]"}`}>
//                     {o.win ? <Diamond /> : null}
//                     {o.win ? "Target" : "Cost"}
//                   </div>
//                   <div className={`${DISPLAY} mt-2 text-[1.05rem] font-bold tracking-[-0.01em] ${o.win ? "text-[#0f0f0f] dark:text-[#EEEEEE]" : "text-black/45 dark:text-[#8EA0AA]"}`}>
//                     {o.label}
//                   </div>
//                   <div className={`mt-1 text-[0.88rem] ${o.win ? "text-black/60 dark:text-[#A0B0BA]" : "text-black/35 dark:text-[#7A8E98]"}`}>{o.note}</div>
//                 </div>
//               </Reveal>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ══════════════ WHAT IT REALLY INVOLVES ══════════════ */}
//       <section className="py-[clamp(64px,9vw,120px)]">
//         <div className={WRAP}>
//           <Reveal>
//             <Tag>What medical coding really involves</Tag>
//           </Reveal>

//           <div className="mt-8 grid gap-x-[clamp(32px,6vw,96px)] gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
//             <Reveal variant="left" delay="delay-[60ms]">
//               <p className={`${DISPLAY} text-[clamp(1.5rem,3vw,2.4rem)] font-bold leading-[1.18] tracking-[-0.03em]`}>
//                 Coding translates the care your clinicians document into the codes payers use to
//                 decide what gets reimbursed.
//               </p>
//             </Reveal>

//             <Reveal variant="right" delay="delay-[120ms]">
//               <div className="space-y-5 text-[1.05rem] leading-[1.75] text-black/65 dark:text-[#A0B0BA]">
//                 <p>
//                   ICD-10-CM, CPT, HCPCS, DRG. It isn&apos;t a clerical afterthought — it&apos;s the
//                   layer of your revenue cycle where clinical accuracy either becomes financial
//                   accuracy, or doesn&apos;t.
//                 </p>
//                 <p>
//                   And it isn&apos;t one task. Facility encounters need coding that reflects the true
//                   complexity of inpatient and outpatient care. Physician visits need E/M and
//                   procedural coding that matches the documentation. Denials tied to coding errors
//                   need root-cause analysis, not just resubmission. And claim edits need resolving
//                   before they slow a clean claim down.
//                 </p>
//                 <p className="text-[#0f0f0f] dark:text-[#EEEEEE]">
//                   Valerion Health brings certified coders — CPC, CCS, CIC, COC — with
//                   specialty-specific expertise to every one of these disciplines.
//                 </p>
//               </div>
//             </Reveal>
//           </div>
//         </div>
//       </section>

//       {/* ══════════════ WHY IT MATTERS — dark ledger ══════════════ */}
//       <section className="relative overflow-hidden bg-[#0b0b0b] py-[clamp(64px,9vw,120px)] text-white">
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[length:46px_46px] [-webkit-mask-image:radial-gradient(circle_at_78%_20%,black,transparent_74%)] [mask-image:radial-gradient(circle_at_78%_20%,black,transparent_74%)]"
//         />

//         <div className={WRAP}>
//           <Reveal>
//             <Tag tone="light">Why it matters</Tag>
//             <h2 className={`${DISPLAY} mt-5 max-w-[24ch] text-[clamp(1.8rem,3.6vw,2.8rem)] font-bold leading-[1.08] tracking-[-0.03em]`}>
//               Small coding decisions compound into large revenue gaps.
//             </h2>
//           </Reveal>

//           <div className="mt-[clamp(36px,5vw,56px)] border-t-2 border-[#ffce00]">
//             {STAKES.map(([cause, effect], i) => (
//               <Reveal key={cause} delay={STAGGER[i]}>
//                 <div className="group grid gap-2 border-b border-white/[0.12] py-[clamp(18px,2.4vw,28px)] transition-colors duration-300 hover:bg-white/[0.03] md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-10 md:px-3">
//                   <div className={`${DISPLAY} flex items-baseline gap-3 text-[1.08rem] font-bold tracking-[-0.015em]`}>
//                     <span className="mt-[7px] transition-transform duration-300 group-hover:scale-125"><Diamond /></span>
//                     {cause}
//                   </div>
//                   <div className="text-[1.02rem] leading-[1.6] text-white/60 transition-colors duration-300 group-hover:text-white/80">
//                     {effect}
//                   </div>
//                 </div>
//               </Reveal>
//             ))}
//           </div>

//           <Reveal delay="delay-[300ms]">
//             <p className="mt-9 max-w-[62ch] text-[1.05rem] leading-[1.7] text-white/60">
//               Coding accuracy isn&apos;t about getting one claim paid. It determines whether your
//               revenue reflects the care you actually deliver — consistently, compliantly, and on
//               schedule.
//             </p>
//           </Reveal>
//         </div>
//       </section>

//       {/* ══════════════ THE FOUR DISCIPLINES ══════════════ */}
//       <section className="py-[clamp(64px,9vw,120px)]">
//         <div className={WRAP}>
//           <Reveal>
//             <Tag>How Valerion Health helps</Tag>
//             <h2 className={`${DISPLAY} mt-5 max-w-[26ch] text-[clamp(1.8rem,3.6vw,2.8rem)] font-bold leading-[1.08] tracking-[-0.03em]`}>
//               Four disciplines, managed as one accountable function.
//             </h2>
//             <p className="mt-6 max-w-[64ch] text-[1.05rem] leading-[1.75] text-black/65 dark:text-[#A0B0BA]">
//               Facility and professional coding, denial resolution, and claim edit management run
//               together rather than in separate queues — so nothing falls between them.
//             </p>
//           </Reveal>

//           <div className="mt-[clamp(40px,5vw,64px)]">
//             {DISCIPLINES.map((d, i) => (
//               <Reveal key={d.title}>
//                 <article className={`group grid gap-6 border-t ${LINE} py-[clamp(32px,4.5vw,56px)] md:grid-cols-[minmax(0,300px)_minmax(0,1fr)] md:gap-[clamp(32px,5vw,80px)] ${i === DISCIPLINES.length - 1 ? `border-b ${LINE}` : ""}`}>

//                   {/* left — label sticks while the detail scrolls */}
//                   <div className="md:sticky md:top-24 md:self-start">
//                     <h3 className={`${DISPLAY} text-[clamp(1.2rem,1.9vw,1.5rem)] font-bold leading-[1.15] tracking-[-0.02em]`}>
//                       {d.title}
//                     </h3>
//                     <span className="mt-4 block h-[3px] w-10 origin-left bg-[#ffce00] transition-transform duration-500 group-hover:scale-x-[2.4]" />
//                     <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1.5">
//                       {d.covers.map((c) => (
//                         <span key={c} className={`${MONO} border-b border-[#ffce00] pb-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-black/50 dark:text-[#8EA0AA]`}>
//                           {c}
//                         </span>
//                       ))}
//                     </div>
//                   </div>

//                   {/* right — detail */}
//                   <div>
//                     {d.intro ? (
//                       <p className="mb-7 max-w-[68ch] text-[1.02rem] leading-[1.75] text-black/65 dark:text-[#A0B0BA]">{d.intro}</p>
//                     ) : null}

//                     <ul className="space-y-3.5">
//                       {d.points.map((p, pi) => (
//                         <Reveal key={p} variant="left" delay={STAGGER[pi]}>
//                           <li className="flex items-start gap-3.5">
//                             <span className="mt-[9px]"><Diamond /></span>
//                             <span className={`${DISPLAY} text-[1rem] font-semibold leading-snug tracking-[-0.01em]`}>{p}</span>
//                           </li>
//                         </Reveal>
//                       ))}
//                     </ul>

//                     <div className="mt-8 border-l-2 border-[#ffce00] bg-[#fff8dc] px-6 py-5 transition-shadow duration-300 hover:shadow-[0_18px_36px_-24px_rgba(15,15,15,0.5)]">
//                       <Tag tone="yellow">The result</Tag>
//                       <p className="mt-2 max-w-[62ch] text-[1.02rem] leading-[1.6] text-[#0f0f0f]">{d.result}</p>
//                     </div>
//                   </div>
//                 </article>
//               </Reveal>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ══════════════ SPECIALTY COVERAGE ══════════════ */}
//       <section className={`border-y ${LINE} bg-[#F5F5F5] dark:bg-[#2C353D] py-[clamp(64px,9vw,120px)]`}>
//         <div className={WRAP}>
//           <Reveal>
//             <Tag>Specialty coverage</Tag>
//             <h2 className={`${DISPLAY} mt-5 max-w-[24ch] text-[clamp(1.8rem,3.6vw,2.8rem)] font-bold leading-[1.08] tracking-[-0.03em]`}>
//               Coded by specialty, not by whoever&apos;s next in the queue.
//             </h2>
//             <p className="mt-6 max-w-[62ch] text-[1.05rem] leading-[1.75] text-black/65 dark:text-[#A0B0BA]">
//               Bundling logic, modifiers, and payer policy differ by field. Charts are routed to
//               coders credentialed in that specialty — every time.
//             </p>
//           </Reveal>

//           <div className="mt-[clamp(36px,5vw,56px)] grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
//             {SPECIALTIES.map((s, i) => (
//               <Reveal key={s.label} delay={STAGGER[i]}>
//                 <figure className="group">
//                   <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
//                     <Image
//                       src={s.image}
//                       alt={s.label}
//                       fill
//                       sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
//                       className="object-cover grayscale transition-all duration-[700ms] group-hover:scale-[1.05] group-hover:grayscale-0"
//                     />
//                     <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-0 bg-[#ffce00] transition-all duration-300 group-hover:h-[4px]" />
//                   </div>
//                   <figcaption className={`${DISPLAY} mt-3 text-[0.9rem] font-semibold leading-snug tracking-[-0.01em] transition-colors duration-300 group-hover:text-[#0f0f0f] dark:group-hover:text-[#EEEEEE] text-black/70 dark:text-[#B0BFC8]`}>
//                     {s.label}
//                   </figcaption>
//                 </figure>
//               </Reveal>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ══════════════ CHALLENGES ══════════════ */}
//       <section className="py-[clamp(64px,9vw,120px)]">
//         <div className={WRAP}>
//           <Reveal>
//             <Tag>Common challenges we solve</Tag>
//             <h2 className={`${DISPLAY} mt-5 max-w-[22ch] text-[clamp(1.8rem,3.6vw,2.8rem)] font-bold leading-[1.08] tracking-[-0.03em]`}>
//               If this sounds familiar, we should talk.
//             </h2>
//           </Reveal>

//           <div className="mt-[clamp(36px,5vw,56px)] grid gap-x-[clamp(32px,5vw,72px)] md:grid-cols-2">
//             {CHALLENGES.map((c, i) => (
//               <Reveal key={c} delay={STAGGER[i]}>
//                 <div className={`group flex items-start gap-4 border-b ${LINE} py-[1.1rem] transition-all duration-300 hover:bg-[#fff8dc] hover:pl-3`}>
//                   <span className={`${MONO} mt-[3px] shrink-0 text-[11px] font-semibold text-[#e0af00]`}>
//                     {String(i + 1).padStart(2, "0")}
//                   </span>
//                   <span className={`${DISPLAY} text-[1rem] font-semibold leading-snug tracking-[-0.01em]`}>{c}</span>
//                 </div>
//               </Reveal>
//             ))}
//           </div>

//           <Reveal variant="scale" delay="delay-[240ms]">
//             <div className="relative mt-[clamp(36px,5vw,56px)] overflow-hidden bg-[#0b0b0b] px-[clamp(24px,4vw,48px)] py-[clamp(28px,4vw,44px)]">
//               <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rotate-45 bg-[#ffce00]/[0.07]" />
//               <div className="relative">
//                 <Tag tone="light">The impact</Tag>
//                 <p className={`${DISPLAY} mt-3 max-w-[46ch] text-[clamp(1.2rem,2.2vw,1.7rem)] font-bold leading-[1.25] tracking-[-0.02em] text-white`}>
//                   Delayed reimbursement, preventable denials, and revenue that doesn&apos;t reflect
//                   the care you actually delivered.
//                 </p>
//                 <p className="mt-4 text-[1rem] text-white/55">
//                   Valerion Health exists to close these gaps — permanently.
//                 </p>
//               </div>
//             </div>
//           </Reveal>
//         </div>
//       </section>

//       {/* ══════════════ CTA ══════════════ */}
//       <section id="talk" className="relative overflow-hidden bg-[#ffb700] py-[clamp(64px,9vw,120px)] text-[#0f0f0f]">
//         <span aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rotate-45 border-2 border-black/10" />
//         <div className={WRAP}>
//           <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end">
//             <Reveal variant="left">
//               <div className="flex items-center gap-3">
//                 <Diamond tone="ink" size="md" />
//                 <span className={`${MONO} text-[10px] font-semibold uppercase tracking-[0.18em] text-black/50 dark:text-[#8EA0AA]`}>
//                   Let&apos;s talk
//                 </span>
//               </div>
//               <h2 className={`${DISPLAY} mt-6 max-w-[18ch] text-[clamp(2rem,4.6vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.035em]`}>
//                 Stop letting coding gaps decide your reimbursement.
//               </h2>
//             </Reveal>

//             <Reveal variant="right" delay="delay-[100ms]">
//               <p className="max-w-[46ch] text-[1.08rem] leading-[1.7] text-black/70 dark:text-[#B0BFC8]">
//                 Let&apos;s build a coding program that gets claims paid the first time — accurately,
//                 compliantly, and on schedule.
//               </p>
//               <div className="mt-8">
//                 <Btn href="/contact">Talk to a coding specialist</Btn>
//               </div>
//             </Reveal>
//           </div>
//         </div>
//       </section>

//       {/* ══════════════ FOOTER ══════════════ */}
//       {/* <footer className="bg-[#0b0b0b] text-white">
//         <div className={`${WRAP} py-[clamp(46px,6vw,68px)]`}>
//           <div className="flex flex-wrap justify-between gap-8">
//             <div>
//               <div className={`${DISPLAY} flex items-center gap-[0.6rem] text-[1.06rem] font-bold tracking-[-0.01em] text-white`}>
//                 <svg viewBox="0 0 26 26" fill="none" aria-hidden="true" className="h-[26px] w-[26px] shrink-0">
//                   <rect width="26" height="26" rx="5" fill="#ffce00" />
//                   <path
//                     d="M4 14h4l2-5 3 9 2.5-6 1.5 2H22"
//                     stroke="#0b0b0b" strokeWidth="2"
//                     strokeLinecap="round" strokeLinejoin="round"
//                   />
//                 </svg>
//                 Valerion&nbsp;Health
//               </div>
//               <p className={`${DISPLAY} mt-[0.9rem] max-w-[34ch] text-[0.86rem] font-normal tracking-[0.02em] text-white/60`}>
//                 Revenue cycle &amp; health information management, built on partnership — for
//                 healthcare organizations across the United States.
//               </p>
//             </div>

//             <div className="text-left sm:text-right">
//               <div className={`${DISPLAY} mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white/50`}>
//                 Get in touch
//               </div>
//               <a
//                 href="mailto:hello@valerionhealth.com"
//                 className={`${DISPLAY} border-b-2 border-[#ffce00] pb-0.5 text-[1.05rem] font-semibold transition-colors hover:text-[#ffce00]`}
//               >
//                 hello@valerionhealth.com
//               </a>
//               <div className="mt-[0.9rem] text-[0.9rem] text-white/[0.55]">United States</div>
//             </div>
//           </div>

//           <div className={`${DISPLAY} mt-[clamp(34px,5vw,54px)] flex flex-wrap justify-between gap-4 border-t border-white/[0.12] pt-[1.6rem] text-[0.74rem] uppercase tracking-[0.06em] text-white/50`}>
//             <span>&copy; {new Date().getFullYear()} Valerion Health</span>
//             <span>Expertise · Innovation · Partnership</span>
//           </div>
//         </div>
//       </footer> */}
//     </div>
//   );
// }



"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";

/* ───────────────────────────────────────────────────────────────
   Tokens carried over from the Valerion pages.
   ink #0f0f0f · yellow #ffce00 · deep #e0af00 · soft #fff8dc
   black #0b0b0b · alt #F5F5F5 · line rgba(15,15,15,.14)
   ─────────────────────────────────────────────────────────────── */
const DISPLAY = "font-[family-name:Helvetica_Neue,Helvetica,Arial,sans-serif]";
const BODY = "font-[family-name:Jost,ui-sans-serif,system-ui,sans-serif]";
const MONO = "font-mono";
const WRAP = "relative mx-auto w-full max-w-[1240px] px-[clamp(20px,5vw,72px)]";
const LINE = "border-black/[0.14] dark:border-[#445060]";
const MUTED = "text-black/65 dark:text-[#A0B0BA]";
const FAINT = "text-black/45 dark:text-[#8EA0AA]";
const EASE = "ease-[cubic-bezier(0.2,0.7,0.2,1)]";

const STAGGER = [
  "", "delay-[60ms]", "delay-[120ms]", "delay-[180ms]", "delay-[240ms]",
  "delay-[300ms]", "delay-[360ms]", "delay-[420ms]", "delay-[480ms]", "delay-[540ms]",
];

/* ───────────────────────────────────────────────────────────────
   Motion
   ─────────────────────────────────────────────────────────────── */
function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        setInView(true);
        observer.disconnect();
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, inView };
}

type Variant = "up" | "left" | "right" | "scale" | "line";

const VARIANTS: Record<Variant, { from: string; to: string; base: string }> = {
  up:    { from: "translate-y-5 opacity-0",  to: "translate-y-0 opacity-100", base: "duration-700" },
  left:  { from: "-translate-x-6 opacity-0", to: "translate-x-0 opacity-100", base: "duration-700" },
  right: { from: "translate-x-6 opacity-0",  to: "translate-x-0 opacity-100", base: "duration-700" },
  scale: { from: "scale-[0.97] opacity-0",   to: "scale-100 opacity-100",     base: "duration-[900ms]" },
  line:  { from: "scale-x-0",                to: "scale-x-100",               base: "duration-[1100ms] origin-left" },
};

function Reveal({
  children, delay = "", className = "", variant = "up",
}: { children: ReactNode; delay?: string; className?: string; variant?: Variant }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const v = VARIANTS[variant];
  return (
    <div
      ref={ref}
      className={`transition-all ${v.base} ${EASE} motion-reduce:!translate-x-0 motion-reduce:!translate-y-0 motion-reduce:!scale-100 motion-reduce:!opacity-100 motion-reduce:transition-none ${
        inView ? v.to : v.from
      } ${delay} ${className}`}
    >
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────── */

function Tag({ children, tone = "ink" }: { children: ReactNode; tone?: "ink" | "light" | "yellow" }) {
  const color =
    tone === "light" ? "text-white/50" : tone === "yellow" ? "text-[#e0af00]" : `${FAINT}`;
  return (
    <span className={`${MONO} text-[10px] font-semibold uppercase tracking-[0.18em] ${color}`}>
      {children}
    </span>
  );
}

function Diamond({ size = "sm", hollow = false, tone = "yellow" }: { size?: "sm" | "md"; hollow?: boolean; tone?: "yellow" | "ink" }) {
  const box = size === "md" ? "h-3 w-3" : "h-[7px] w-[7px]";
  const fill = tone === "ink" ? "bg-[#0f0f0f]" : "bg-[#ffce00]";
  return (
    <span
      aria-hidden="true"
      className={`shrink-0 rotate-45 ${box} ${hollow ? "border border-black/30 dark:border-white/30 bg-transparent" : fill}`}
    />
  );
}

function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M3 8.2l3.4 3.3L13 4.6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Btn({ href, children, tone = "ink" }: { href: string; children: ReactNode; tone?: "ink" | "yellow" }) {
  const skin =
    tone === "yellow"
      ? "border-[#ffce00] bg-[#ffce00] text-[#0f0f0f] hover:border-white hover:bg-white"
      : "border-[#0f0f0f] bg-[#0f0f0f] text-white hover:border-[#ffce00] hover:bg-[#ffce00] hover:text-[#0f0f0f]";
  return (
    <a
      href={href}
      className={`${DISPLAY} group relative inline-flex items-center gap-3 overflow-hidden rounded-sm border-[1.5px] px-[1.6rem] py-[0.95rem] text-[0.92rem] font-semibold tracking-[0.01em] transition-all duration-[250ms] hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-14px_rgba(15,15,15,0.5)] ${skin}`}
    >
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative">{children}</span>
      <span aria-hidden="true" className="relative transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
    </a>
  );
}

/* ───────────────────────────────────────────────────────────────
   Content
   NOTE: images below are placeholders drawn from /public — swap
   them for coding-specific photography when you have it.
   ─────────────────────────────────────────────────────────────── */

const CODE_SETS = ["ICD-10-CM", "ICD-10-PCS", "CPT", "HCPCS", "DRG"];

/** The revenue cycle, with coding located inside it. */
const CYCLE = [
  { step: "01", label: "Patient access",   note: "Registration & eligibility",   here: false },
  { step: "02", label: "Documentation",    note: "The clinician records care",   here: false },
  { step: "03", label: "Medical coding",   note: "Documentation becomes a claim", here: true  },
  { step: "04", label: "Claim submission", note: "Scrubbed, edited, sent",       here: false },
  { step: "05", label: "Reimbursement",    note: "The payer adjudicates",        here: false },
];

const OUTCOMES = [
  { label: "Paid, first pass", note: "Cash lands on schedule. Nothing to rework.", win: true },
  { label: "Delayed for review", note: "Cash sits in a queue while staff chase it.", win: false },
  { label: "Denied outright", note: "Rework, appeal, or write it off entirely.", win: false },
];

const STAKES: [string, string][] = [
  ["One unsupported E/M level", "A downcode that costs revenue on every visit like it."],
  ["One missed diagnosis code", "A claim that underrepresents the care delivered."],
  ["One unresolved claim edit", "A clean claim stuck in queue for weeks."],
  ["One denial left unanalyzed", "A pattern that keeps repeating."],
];

type Discipline = { title: string; covers: string[]; image: string; intro?: string; points: string[]; result: string };

const DISCIPLINES: Discipline[] = [
  {
    title: "Inpatient & Outpatient Facility Coding",
    covers: ["ICD-10-CM", "ICD-10-PCS", "CPT", "HCPCS", "DRG"],
    image: "/Surgery.jpg",
    intro:
      "Facility coding carries its own rules, edit checks, and reimbursement logic — and it's unforgiving of shortcuts. Our coders are cross-trained across inpatient and outpatient settings, capturing the full clinical complexity of every encounter.",
    points: [
      "DRG-accurate inpatient coding aligned to ICD-10-CM and ICD-10-PCS",
      "Precise outpatient and ambulatory coding across CPT and HCPCS",
      "Specialty-trained coders that scale with patient volume",
      "Reduced DNFB/DNFC exposure and fewer coding-related backlogs",
    ],
    result:
      "Facility claims that reflect the true complexity of care delivered, submitted faster and with fewer errors.",
  },
  {
    title: "Professional / Physician Coding",
    covers: ["E/M leveling", "CPT", "Modifiers"],
    image: "/Primary Care.jpg",
    intro:
      "Evaluation & Management and procedural coding that matches what the physician actually documented — no more, and no less.",
    points: [
      "E/M coding aligned to current CMS and payer-specific guidelines",
      "Procedure coding across a full range of specialties",
      "Consistent, defensible coding that protects revenue and compliance",
      "Support that scales from solo practices to multi-specialty groups",
    ],
    result:
      "Physician claims coded to reflect the actual level and complexity of care provided, with fewer denials and fewer downcodes.",
  },
  {
    title: "Coding Denial Analysis & Management",
    covers: ["Root cause", "Payer", "Coder", "Claim type"],
    image: "/solution.jpg",
    intro:
      "Denials tied to coding errors get traced to their source — not simply resubmitted and forgotten.",
    points: [
      "Root-cause analysis of coding-related denials, not just resubmission",
      "Faster turnaround on denied and pending claims",
      "Fewer repeat denials over time",
      "Clear reporting on denial trends by payer, coder, and claim type",
    ],
    result:
      "A measurable decline in coding-related denials, and a coding process that keeps improving instead of repeating the same mistakes.",
  },
  {
    title: "Edit Resolution",
    covers: ["NCCI", "MUE", "Payer-specific"],
    image: "/Neurology.jpg",
    intro:
      "Claim and billing edits are one of the most common reasons clean claims stall before they're even submitted. We clear them quickly and accurately, so nothing sits in queue longer than it has to.",
    points: [
      "Rapid resolution of claim edits and billing edits",
      "Reduced manual rework for your billing and coding staff",
      "Faster time-to-submission and time-to-payment",
      "Fewer claims held up in pre-submission review",
    ],
    result:
      "Clean claims that move through submission without delay, and a billing team that isn't stuck untangling edits.",
  },
];

const SPECIALTIES = [
  { label: "Primary Care", image: "/Primary Care.jpg" },
  { label: "Cardiology", image: "/Cardiology.jpg" },
  { label: "Orthopedics", image: "/Orthopedics.jpg" },
  { label: "Oncology", image: "/Oncology.jpg" },
  { label: "Gastroenterology", image: "/Gastroenterology.jpg" },
  { label: "Neurology", image: "/Neurology.jpg" },
  { label: "Dermatology", image: "/Dermatology.jpg" },
  { label: "Pediatrics", image: "/pediatrics.jpg" },
  { label: "Surgery", image: "/Surgery.jpg" },
  { label: "Behavioral Health", image: "/Behavioral Health.jpg" },
];

/** Symptom → what it actually costs you. */
const CHALLENGES: [string, string][] = [
  ["Coding accuracy varies by coder, department, or facility", "Unpredictable reimbursement"],
  ["E/M levels don't match supporting documentation", "Downcodes and audit exposure"],
  ["Coding denials pile up with no process to resolve them", "The same denial, every month"],
  ["Claim edits slow down clean claim submission", "Cash stuck before it ever ships"],
  ["Coding backlogs build during high patient volume", "DNFB climbing week over week"],
  ["Limited specialty-specific coding expertise in-house", "Complex cases coded conservatively"],
  ["Scaling coding operations as volume grows is difficult", "Growth outruns the back office"],
];

/* ───────────────────────────────────────────────────────────────
   Specialty carousel — rAF scroll, pauses on hover/focus.
   ─────────────────────────────────────────────────────────────── */
function SpecialtyCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const tick = () => {
      if (!pausedRef.current) {
        el.scrollLeft += 0.55;
        const half = el.scrollWidth / 2;
        if (half > 0 && el.scrollLeft >= half) el.scrollLeft -= half;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const pause = () => { pausedRef.current = true; };
  const resume = () => { pausedRef.current = false; };

  return (
    <div
      className="relative [-webkit-mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocusCapture={pause}
      onBlurCapture={resume}
      onTouchStart={pause}
      onTouchEnd={resume}
    >
      <div
        ref={trackRef}
        className="flex gap-4 overflow-x-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {[...SPECIALTIES, ...SPECIALTIES].map((s, i) => (
          <figure
            key={`${s.label}-${i}`}
            tabIndex={0}
            className="group relative h-[150px] w-[220px] shrink-0 overflow-hidden rounded-sm outline-none ring-[#ffce00] focus-visible:ring-2 sm:h-[170px] sm:w-[250px]"
          >
            <Image
              src={s.image}
              alt={s.label}
              fill
              sizes="250px"
              className="object-cover grayscale transition-all duration-[600ms] group-hover:scale-[1.06] group-hover:grayscale-0 group-focus:scale-[1.06] group-focus:grayscale-0"
            />
            {/* label appears on hover */}
            <figcaption className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-black/25 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus:opacity-100">
              <span className={`${DISPLAY} translate-y-2 text-[0.95rem] font-bold tracking-[-0.01em] text-white transition-transform duration-300 group-hover:translate-y-0 group-focus:translate-y-0`}>
                {s.label}
              </span>
            </figcaption>
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-0 bg-[#ffce00] transition-all duration-300 group-hover:h-[3px] group-focus:h-[3px]" />
          </figure>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────── */

export default function MedicalCodingPage() {
  return (
    <div className={`${BODY} min-h-screen bg-white dark:bg-[#303841] text-[17px] font-normal leading-[1.68] text-[#0f0f0f] dark:text-[#EEEEEE] antialiased selection:bg-[#ffce00] selection:text-[#0f0f0f] max-[560px]:text-base`}>

      {/* ══════════════ HERO ══════════════ */}
      <section className="relative overflow-hidden bg-white dark:bg-[#303841]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(15,15,15,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(15,15,15,0.045)_1px,transparent_1px)] bg-[length:52px_52px] [-webkit-mask-image:radial-gradient(circle_at_18%_10%,black,transparent_70%)] [mask-image:radial-gradient(circle_at_18%_10%,black,transparent_70%)]"
        />

        <div className={`${WRAP} pb-[clamp(56px,8vw,96px)] pt-[clamp(64px,10vw,120px)]`}>
          <div className="grid items-center gap-[clamp(40px,6vw,80px)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">

            <div>
              <Reveal>
                <div className="flex items-center gap-3">
                  <Diamond />
                  <Tag>Mid-cycle &nbsp;·&nbsp; Medical Coding</Tag>
                </div>
              </Reveal>

              <Reveal delay="delay-[80ms]">
                <h1 className={`${DISPLAY} mt-6 max-w-[14ch] text-[clamp(2.6rem,5.6vw,4.4rem)] font-bold leading-[0.98] tracking-[-0.04em]`}>
                  Precision coding, from chart to claim.
                </h1>
              </Reveal>

              <Reveal delay="delay-[160ms]">
                <p className={`${DISPLAY} mt-7 border-t-[3px] border-[#ffce00] pt-5 text-[clamp(1.1rem,1.7vw,1.35rem)] font-semibold leading-[1.3] tracking-[-0.015em]`}>
                  Certified coding across every claim type — inpatient, outpatient, and professional.
                </p>
              </Reveal>

              <Reveal delay="delay-[240ms]">
                <div className={`mt-6 space-y-4 text-[1.02rem] leading-[1.75] ${MUTED}`}>
                  <p>
                    Medical coding sits at the mid-cycle of revenue cycle management — the point
                    where clinical documentation becomes a billable, compliant claim.
                  </p>
                  <p>
                    Every code assigned determines whether that claim gets paid on the first pass,
                    delayed for review, or denied outright. Our certified teams make sure it&apos;s
                    the first outcome, every time.
                  </p>
                </div>
              </Reveal>

              <Reveal delay="delay-[320ms]">
                <div className="mt-9"><Btn href="#talk">Talk to a coding specialist</Btn></div>
              </Reveal>

              <Reveal delay="delay-[400ms]">
                <div className={`mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t ${LINE} pt-6`}>
                  {CODE_SETS.map((c) => (
                    <span key={c} className={`${MONO} text-[11px] font-semibold uppercase tracking-[0.14em] ${FAINT} transition-colors duration-200 hover:text-[#0f0f0f] dark:hover:text-[#EEEEEE]`}>
                      {c}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal variant="scale" delay="delay-[200ms]" className="relative">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm shadow-[0_40px_80px_-40px_rgba(15,15,15,0.55)] max-lg:aspect-[16/11]">
                <Image
                  src="/solution.jpg"
                  alt="Certified coder reviewing a clinical chart before claim submission"
                  fill
                  sizes="(max-width: 1024px) 100vw, 46vw"
                  className="object-cover transition-transform duration-[1200ms] hover:scale-[1.04]"
                  priority
                />
                <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent" />
                <span aria-hidden="true" className="pointer-events-none absolute right-5 top-5 h-10 w-10 border-r-2 border-t-2 border-[#ffce00]" />
              </div>

              <div className="absolute -bottom-6 left-4 w-[min(280px,80%)] border-l-[3px] border-[#ffce00] bg-white p-5 shadow-[0_24px_50px_-20px_rgba(15,15,15,0.4)] dark:bg-[#3A4750] lg:-left-10">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ffce00] opacity-75 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#e0af00]" />
                  </span>
                  <Tag>Claim status</Tag>
                </div>
                <ul className="mt-3 space-y-2">
                  {[["Chart received", false], ["Coded & audited", false], ["Paid, first pass", true]].map(([label, win]) => (
                    <li key={String(label)} className="flex items-center gap-2.5">
                      <Diamond tone={win ? "yellow" : "ink"} />
                      <span className={`${DISPLAY} text-[0.86rem] font-semibold tracking-[-0.01em] ${win ? "text-[#0f0f0f] dark:text-[#EEEEEE]" : FAINT}`}>
                        {label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══════════════ WHERE CODING SITS — the cycle map ══════════════ */}
      <section className={`border-y ${LINE} bg-[#F5F5F5] py-[clamp(64px,9vw,110px)] dark:bg-[#2C353D]`}>
        <div className={WRAP}>
          <Reveal>
            <Tag>Where coding sits</Tag>
            <h2 className={`${DISPLAY} mt-5 max-w-[26ch] text-[clamp(1.8rem,3.6vw,2.8rem)] font-bold leading-[1.08] tracking-[-0.03em]`}>
              The mid-cycle checkpoint every claim passes through.
            </h2>
            <p className={`mt-6 max-w-[60ch] text-[1.05rem] leading-[1.75] ${MUTED}`}>
              Everything upstream produces documentation. Everything downstream depends on how that
              documentation was coded.
            </p>
          </Reveal>

          {/* the cycle */}
          <div className="mt-[clamp(40px,5vw,64px)] grid gap-4 md:grid-cols-5 md:items-start md:gap-3">
            {CYCLE.map((c, i) => (
              <Reveal key={c.step} delay={STAGGER[i]} className="h-full">
                {c.here ? (
                  <div className="relative h-full rounded-sm bg-[#ffce00] p-5 shadow-[0_22px_44px_-20px_rgba(15,15,15,0.45)] md:-mt-5">
                    <span aria-hidden="true" className="absolute -top-2 left-5 h-4 w-4 rotate-45 bg-[#ffce00]" />
                    <div className={`${MONO} relative text-[9px] font-bold uppercase tracking-[0.18em] text-black/60`}>
                      You are here
                    </div>
                    <div className={`${DISPLAY} relative mt-2 text-[1.12rem] font-bold leading-tight tracking-[-0.02em] text-[#0f0f0f]`}>
                      {c.label}
                    </div>
                    <p className="relative mt-1.5 text-[0.86rem] leading-snug text-black/65">{c.note}</p>
                  </div>
                ) : (
                  <div className={`h-full border-t-2 ${LINE} pt-5`}>
                    <span className={`${MONO} text-[10px] font-semibold tracking-[0.16em] ${FAINT}`}>{c.step}</span>
                    <div className={`${DISPLAY} mt-2 text-[1.02rem] font-bold leading-tight tracking-[-0.015em] ${FAINT}`}>
                      {c.label}
                    </div>
                    <p className={`mt-1.5 text-[0.84rem] leading-snug ${FAINT}`}>{c.note}</p>
                  </div>
                )}
              </Reveal>
            ))}
          </div>

          {/* the fork */}
          <div className={`mt-[clamp(44px,6vw,72px)] border-t ${LINE} pt-[clamp(32px,4vw,48px)]`}>
            <Reveal>
              <p className={`${DISPLAY} mb-8 max-w-[44ch] text-[clamp(1.1rem,1.9vw,1.4rem)] font-bold leading-[1.3] tracking-[-0.02em]`}>
                From that one checkpoint, a claim can only go three ways.
              </p>
            </Reveal>

            <div className="grid gap-4 md:grid-cols-3">
              {OUTCOMES.map((o, i) => (
                <Reveal key={o.label} delay={STAGGER[i + 1]} className="h-full">
                  <div
                    className={`h-full rounded-sm p-6 transition-all duration-300 ${
                      o.win
                        ? "border-l-[4px] border-[#ffce00] bg-white shadow-[0_20px_40px_-24px_rgba(15,15,15,0.4)] hover:-translate-y-1 dark:bg-[#3A4750]"
                        : `border border-dashed ${LINE} bg-transparent`
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {o.win ? (
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#ffce00]">
                          <Check className="h-3 w-3 text-[#0f0f0f]" />
                        </span>
                      ) : (
                        <span className={`h-5 w-5 rounded-full border ${LINE}`} />
                      )}
                      <Tag tone={o.win ? "yellow" : "ink"}>{o.win ? "Target" : "Cost"}</Tag>
                    </div>
                    <div className={`${DISPLAY} mt-3 text-[1.15rem] font-bold tracking-[-0.02em] ${o.win ? "text-[#0f0f0f] dark:text-[#EEEEEE]" : FAINT}`}>
                      {o.label}
                    </div>
                    <p className={`mt-2 text-[0.92rem] leading-[1.55] ${o.win ? MUTED : FAINT}`}>{o.note}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ WHAT IT REALLY INVOLVES ══════════════ */}
      <section className="py-[clamp(64px,9vw,120px)]">
        <div className={WRAP}>
          <Reveal><Tag>What medical coding really involves</Tag></Reveal>

          <div className="mt-8 grid gap-x-[clamp(32px,6vw,96px)] gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <Reveal variant="left" delay="delay-[60ms]">
              <p className={`${DISPLAY} text-[clamp(1.5rem,3vw,2.4rem)] font-bold leading-[1.18] tracking-[-0.03em]`}>
                Coding translates the care your clinicians document into the codes payers use to
                decide what gets reimbursed.
              </p>
            </Reveal>

            <Reveal variant="right" delay="delay-[120ms]">
              <div className={`space-y-5 text-[1.05rem] leading-[1.75] ${MUTED}`}>
                <p>
                  ICD-10-CM, CPT, HCPCS, DRG. It isn&apos;t a clerical afterthought — it&apos;s the
                  layer of your revenue cycle where clinical accuracy either becomes financial
                  accuracy, or doesn&apos;t.
                </p>
                <p>
                  And it isn&apos;t one task. Facility encounters need coding that reflects the true
                  complexity of inpatient and outpatient care. Physician visits need E/M and
                  procedural coding that matches the documentation. Denials tied to coding errors
                  need root-cause analysis, not just resubmission. And claim edits need resolving
                  before they slow a clean claim down.
                </p>
                <p className="text-[#0f0f0f] dark:text-[#EEEEEE]">
                  Valerion Health brings certified coders — CPC, CCS, CIC, COC — with
                  specialty-specific expertise to every one of these disciplines.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══════════════ WHY IT MATTERS — dark ledger ══════════════ */}
      <section className="relative overflow-hidden bg-[#0b0b0b] py-[clamp(64px,9vw,120px)] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[length:46px_46px] [-webkit-mask-image:radial-gradient(circle_at_78%_20%,black,transparent_74%)] [mask-image:radial-gradient(circle_at_78%_20%,black,transparent_74%)]"
        />
        <div className={WRAP}>
          <Reveal>
            <Tag tone="light">Why it matters</Tag>
            <h2 className={`${DISPLAY} mt-5 max-w-[24ch] text-[clamp(1.8rem,3.6vw,2.8rem)] font-bold leading-[1.08] tracking-[-0.03em]`}>
              Small coding decisions compound into large revenue gaps.
            </h2>
          </Reveal>

          <div className="mt-[clamp(36px,5vw,56px)] border-t-2 border-[#ffce00]">
            {STAKES.map(([cause, effect], i) => (
              <Reveal key={cause} delay={STAGGER[i]}>
                <div className="group grid gap-2 border-b border-white/[0.12] py-[clamp(18px,2.4vw,28px)] transition-colors duration-300 hover:bg-white/[0.03] md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-10 md:px-3">
                  <div className={`${DISPLAY} flex items-baseline gap-3 text-[1.08rem] font-bold tracking-[-0.015em]`}>
                    <span className="mt-[7px] transition-transform duration-300 group-hover:scale-125"><Diamond /></span>
                    {cause}
                  </div>
                  <div className="text-[1.02rem] leading-[1.6] text-white/60 transition-colors duration-300 group-hover:text-white/80">
                    {effect}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay="delay-[300ms]">
            <p className="mt-9 max-w-[62ch] text-[1.05rem] leading-[1.7] text-white/60">
              Coding accuracy isn&apos;t about getting one claim paid. It determines whether your
              revenue reflects the care you actually deliver — consistently, compliantly, and on
              schedule.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ══════════════ THE FOUR DISCIPLINES ══════════════ */}
      <section className="py-[clamp(64px,9vw,120px)]">
        <div className={WRAP}>
          <Reveal>
            <Tag>How Valerion Health helps</Tag>
            <h2 className={`${DISPLAY} mt-5 max-w-[26ch] text-[clamp(1.8rem,3.6vw,2.8rem)] font-bold leading-[1.08] tracking-[-0.03em]`}>
              Four disciplines, managed as one accountable function.
            </h2>
            <p className={`mt-6 max-w-[64ch] text-[1.05rem] leading-[1.75] ${MUTED}`}>
              Facility and professional coding, denial resolution, and claim edit management run
              together rather than in separate queues — so nothing falls between them.
            </p>
          </Reveal>

          <div className="mt-[clamp(40px,5vw,64px)]">
            {DISCIPLINES.map((d, i) => (
              <Reveal key={d.title}>
                <article className={`group grid gap-8 border-t ${LINE} py-[clamp(32px,4.5vw,56px)] md:grid-cols-[minmax(0,330px)_minmax(0,1fr)] md:gap-[clamp(32px,5vw,72px)] ${i === DISCIPLINES.length - 1 ? `border-b ${LINE}` : ""}`}>

                  {/* left — title, rule, code sets, image */}
                  <div className="md:sticky md:top-24 md:self-start">
                    <h3 className={`${DISPLAY} text-[clamp(1.2rem,1.9vw,1.5rem)] font-bold leading-[1.15] tracking-[-0.02em]`}>
                      {d.title}
                    </h3>
                    <span className="mt-4 block h-[3px] w-10 origin-left bg-[#ffce00] transition-transform duration-500 group-hover:scale-x-[2.4]" />

                    <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1.5">
                      {d.covers.map((c) => (
                        <span key={c} className={`${MONO} border-b border-[#ffce00] pb-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${FAINT}`}>
                          {c}
                        </span>
                      ))}
                    </div>

                    <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-sm">
                      <Image
                        src={d.image}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 100vw, 330px"
                        className="object-cover transition-transform duration-[900ms] group-hover:scale-[1.06]"
                      />
                      <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
                      <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-[3px] w-0 bg-[#ffce00] transition-all duration-500 group-hover:w-full" />
                    </div>
                  </div>

                  {/* right — detail */}
                  <div>
                    {d.intro ? (
                      <p className={`mb-7 max-w-[68ch] text-[1.02rem] leading-[1.75] ${MUTED}`}>{d.intro}</p>
                    ) : null}

                    <ul className="space-y-3.5">
                      {d.points.map((p, pi) => (
                        <Reveal key={p} variant="left" delay={STAGGER[pi]}>
                          <li className="flex items-start gap-3.5">
                            <span className="mt-[9px]"><Diamond /></span>
                            <span className={`${DISPLAY} text-[1rem] font-semibold leading-snug tracking-[-0.01em]`}>{p}</span>
                          </li>
                        </Reveal>
                      ))}
                    </ul>

                    <div className="mt-8 border-l-2 border-[#ffce00] bg-[#fff8dc] px-6 py-5 transition-shadow duration-300 hover:shadow-[0_18px_36px_-24px_rgba(15,15,15,0.5)]">
                      <Tag tone="yellow">The result</Tag>
                      <p className="mt-2 max-w-[62ch] text-[1.02rem] leading-[1.6] text-[#0f0f0f]">{d.result}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ SPECIALTY COVERAGE — carousel ══════════════ */}
      <section className={`overflow-hidden border-y ${LINE} bg-[#F5F5F5] py-[clamp(64px,9vw,110px)] dark:bg-[#2C353D]`}>
        <div className={WRAP}>
          <Reveal>
            <Tag>Specialty coverage</Tag>
            <h2 className={`${DISPLAY} mt-5 max-w-[24ch] text-[clamp(1.8rem,3.6vw,2.8rem)] font-bold leading-[1.08] tracking-[-0.03em]`}>
              Coded by specialty, not by whoever&apos;s next in the queue.
            </h2>
            <p className={`mt-6 max-w-[62ch] text-[1.05rem] leading-[1.75] ${MUTED}`}>
              Bundling logic, modifiers, and payer policy differ by field. Charts are routed to
              coders credentialed in that specialty — every time.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-[clamp(36px,5vw,56px)]">
          <SpecialtyCarousel />
        </Reveal>

        <div className={`${WRAP} mt-6`}>
          <Tag>Hover to pause</Tag>
        </div>
      </section>

      {/* ══════════════ CHALLENGES — the audit checklist ══════════════ */}
      <section className="py-[clamp(64px,9vw,120px)]">
        <div className={WRAP}>
          <div className="grid gap-[clamp(36px,5vw,72px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.72fr)]">

            {/* checklist */}
            <div>
              <Reveal>
                <Tag>Common challenges we solve</Tag>
                <h2 className={`${DISPLAY} mt-5 max-w-[20ch] text-[clamp(1.8rem,3.6vw,2.8rem)] font-bold leading-[1.08] tracking-[-0.03em]`}>
                  If this sounds familiar, we should talk.
                </h2>
                <p className={`mt-5 max-w-[56ch] text-[1.02rem] leading-[1.7] ${MUTED}`}>
                  Tick the ones you recognise. Each has a cost attached, whether or not it shows up
                  on a report.
                </p>
              </Reveal>

              <ul className={`mt-9 border-t ${LINE}`}>
                {CHALLENGES.map(([symptom, cost], i) => (
                  <Reveal key={symptom} delay={STAGGER[i]}>
                    <li className={`group flex items-start gap-4 border-b ${LINE} py-4 transition-all duration-300 hover:bg-[#fff8dc] hover:pl-3 dark:hover:bg-[#3A4750]`}>
                      {/* checkbox that fills on hover */}
                      <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[3px] border-2 border-black/25 transition-all duration-300 group-hover:border-[#ffce00] group-hover:bg-[#ffce00] dark:border-white/25`}>
                        <Check className="h-3 w-3 text-[#0f0f0f] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className={`${DISPLAY} block text-[1rem] font-semibold leading-snug tracking-[-0.01em]`}>
                          {symptom}
                        </span>
                        <span className={`${MONO} mt-1 block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#e0af00]`}>
                          {cost}
                        </span>
                      </span>

                      <span className={`${MONO} mt-1 shrink-0 text-[11px] font-semibold ${FAINT}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>

            {/* image + impact */}
            <Reveal variant="right" className="lg:sticky lg:top-24 lg:self-start">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm shadow-[0_36px_70px_-36px_rgba(15,15,15,0.5)] max-lg:aspect-[16/10]">
                <Image
                  src="/Cardiology.jpg"
                  alt="Revenue cycle team working through a coding backlog"
                  fill
                  sizes="(max-width: 1024px) 100vw, 34vw"
                  className="object-cover transition-transform duration-[1200ms] hover:scale-[1.05]"
                />
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <span aria-hidden="true" className="pointer-events-none absolute left-5 top-5 h-10 w-10 border-l-2 border-t-2 border-[#ffce00]" />
              </div>

              <div className="relative -mt-10 ml-4 overflow-hidden bg-[#0b0b0b] px-6 py-7 shadow-[0_24px_50px_-22px_rgba(15,15,15,0.6)] lg:-mr-6">
                <span aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rotate-45 bg-[#ffce00]/[0.08]" />
                <div className="relative">
                  <Tag tone="light">The impact</Tag>
                  <p className={`${DISPLAY} mt-3 text-[clamp(1.1rem,1.8vw,1.4rem)] font-bold leading-[1.3] tracking-[-0.02em] text-white`}>
                    Delayed reimbursement, preventable denials, and revenue that doesn&apos;t reflect
                    the care you actually delivered.
                  </p>
                  <p className="mt-4 text-[0.95rem] leading-[1.6] text-white/55">
                    Valerion Health exists to close these gaps — permanently.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══════════════ CTA ══════════════ */}
      <section id="talk" className="relative overflow-hidden bg-[#ffb700] py-[clamp(64px,9vw,120px)] text-[#0f0f0f]">
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rotate-45 border-2 border-black/10" />
        <div className={WRAP}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end">
            <Reveal variant="left">
              <div className="flex items-center gap-3">
                <Diamond tone="ink" size="md" />
                <span className={`${MONO} text-[10px] font-semibold uppercase tracking-[0.18em] text-black/50`}>
                  Let&apos;s talk
                </span>
              </div>
              <h2 className={`${DISPLAY} mt-6 max-w-[18ch] text-[clamp(2rem,4.6vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.035em]`}>
                Stop letting coding gaps decide your reimbursement.
              </h2>
            </Reveal>

            <Reveal variant="right" delay="delay-[100ms]">
              <p className="max-w-[46ch] text-[1.08rem] leading-[1.7] text-black/70">
                Let&apos;s build a coding program that gets claims paid the first time — accurately,
                compliantly, and on schedule.
              </p>
              <div className="mt-8"><Btn href="/contact">Talk to a coding specialist</Btn></div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}