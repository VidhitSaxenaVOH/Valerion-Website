/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import {
  ArrowRight, Check, Bone, HeartPulse, Hand, Activity, Brain, Dna,
  Eye, Ear, Droplet, Zap, Baby, HeartHandshake,
  Code2, FileCheck, ShieldCheck, TrendingUp, Database, BarChart3,
  type LucideIcon,
} from "lucide-react";

/* ───────────────────────────────────────────────────────────────
   Design tokens, expressed as Tailwind class strings.
   Mirrors the token set used across the other Valerion pages:
   ink #0f0f0f · yellow #ffce00 · yellow-soft #fff8dc · black #0b0b0b
   line rgba(15,15,15,.14) · alt surface #F5F5F5
   ─────────────────────────────────────────────────────────────── */
const DISPLAY = "font-[family-name:Helvetica_Neue,Helvetica,Arial,sans-serif]";
const BODY = "font-[family-name:Jost,ui-sans-serif,system-ui,sans-serif]";
const WRAP = "relative mx-auto w-full max-w-[1240px] px-[clamp(20px,5vw,72px)]";
const SECTION = "relative overflow-hidden py-[clamp(60px,8vw,116px)]";
const LINE = "border-black/[0.14] dark:border-[#445060]";
const H2 = `${DISPLAY} text-[clamp(1.9rem,4.2vw,3.2rem)] font-bold leading-[1.02] tracking-[-0.025em]`;
const EASE = "ease-[cubic-bezier(0.2,0.7,0.2,1)]";

/* Literal delay classes so Tailwind's scanner can see them. */
const STAGGER = [
  "", "delay-[70ms]", "delay-[140ms]", "delay-[210ms]", "delay-[280ms]",
  "delay-[350ms]", "delay-[420ms]", "delay-[490ms]",
];

/* Shorter step for the long grids, so the last tile isn't a second behind. */
const STAGGER_FAST = [
  "", "delay-[40ms]", "delay-[80ms]", "delay-[120ms]", "delay-[160ms]", "delay-[200ms]",
  "delay-[240ms]", "delay-[280ms]", "delay-[320ms]", "delay-[360ms]", "delay-[400ms]", "delay-[440ms]",
];

/* ───────────────────────────────────────────────────────────────
   Scroll reveal — IntersectionObserver toggles Tailwind classes.
   Reduced motion is handled by the motion-reduce: variant, so no
   JS branch is needed for it.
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
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, inView };
}

function Reveal({
  children, delay = "", className = "",
}: { children: ReactNode; delay?: string; className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        inView ? "translate-y-0 opacity-100" : "translate-y-[22px] opacity-0"
      } ${delay} ${className}`}
    >
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────── */

function Eyebrow({ code, children, tone = "light" }: { code: string; children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <span className={`${DISPLAY} inline-flex items-center gap-[0.7em] text-[0.72rem] font-semibold uppercase tracking-[0.24em] ${tone === "dark" ? "text-white" : "text-[#0f0f0f] dark:text-[#EEEEEE]"}`}>
      <span className="inline-flex items-center justify-center rounded-sm bg-[#ffce00] px-[0.5em] py-[0.28em] text-[0.66rem] font-bold tracking-[0.05em] text-[#0f0f0f]">
        {code}
      </span>
      {children}
    </span>
  );
}

function Mark({ children }: { children: ReactNode }) {
  return (
    <span className="bg-[linear-gradient(transparent_56%,#ffce00_56%,#ffce00_94%,transparent_94%)] px-[0.05em]">
      {children}
    </span>
  );
}

function Btn({
  href, children, variant = "ink", className = "", type,
}: {
  href?: string; children: ReactNode;
  variant?: "ink" | "yellow" | "link"; className?: string; type?: "submit";
}) {
  /* Secondary CTA — the underlined arrow link from the original design system. */
  if (variant === "link") {
    return (
      <a
        href={href}
        className={`${DISPLAY} group inline-flex items-center gap-2 border-b-2 border-transparent pb-0.5 text-[0.92rem] font-semibold transition-colors duration-[250ms] hover:border-[#ffce00] ${className}`}
      >
        {children}
        <ArrowRight className="h-4 w-4 transition-transform duration-[250ms] group-hover:translate-x-[5px]" strokeWidth={2} />
      </a>
    );
  }

  const base = `${DISPLAY} group inline-flex cursor-pointer items-center gap-[0.6rem] rounded-sm border-[1.5px] px-[1.6rem] py-[0.95rem] text-[0.92rem] font-semibold tracking-[0.01em] transition-all duration-[250ms] hover:-translate-y-0.5`;
  const skin =
    variant === "yellow"
      ? "border-[#ffce00] bg-[#ffb700] text-[#0f0f0f] hover:border-white hover:bg-white"
      : "border-[#0f0f0f] bg-[#0f0f0f] text-white hover:border-[#ffce00] hover:bg-[#ffce00] hover:text-[#0f0f0f]";

  const inner = (
    <>
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={2} />
    </>
  );

  if (type === "submit") {
    return <button type="submit" className={`${base} ${skin} ${className}`}>{inner}</button>;
  }
  return <a href={href} className={`${base} ${skin} ${className}`}>{inner}</a>;
}

/* ───────────────────────────────────────────────────────────────
   Content
   ─────────────────────────────────────────────────────────────── */

const PARTNER_GOALS = [
  "Specialty-specific coding expertise",
  "Maximized reimbursement",
  "Compliance at every step",
];

const SPECIALTIES: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: Bone,           title: "Orthopedics",       body: "Surgical and non-surgical musculoskeletal care with complex bundling rules." },
  { icon: HeartPulse,     title: "Cardiology",        body: "High-acuity diagnostic and procedural care under close payer scrutiny." },
  { icon: Hand,           title: "Dermatology",       body: "A mix of medical, surgical, and cosmetic services with distinct coding pathways." },
  { icon: Activity,       title: "Gastroenterology",  body: "Procedure-heavy care requiring accurate endoscopic and diagnostic coding." },
  { icon: Brain,          title: "Neurology",         body: "Complex diagnostic and chronic-condition care with detailed documentation demands." },
  { icon: Dna,            title: "Oncology",          body: "High-stakes, drug-intensive treatment where coding delays can affect access to care." },
  { icon: Eye,            title: "Ophthalmology",     body: "High-volume procedural and diagnostic care with detailed modifier requirements." },
  { icon: Ear,            title: "ENT",               body: "Surgical and diagnostic care spanning multiple anatomical regions and coding sets." },
  { icon: Droplet,        title: "Urology",           body: "Procedural and diagnostic care requiring precise surgical and E/M coding." },
  { icon: Zap,            title: "Pain Management",   body: "A high-scrutiny specialty requiring meticulous documentation and compliance." },
  { icon: Baby,           title: "Women's Health",    body: "Care spanning primary, surgical, and obstetric services with varied coding needs." },
  { icon: HeartHandshake, title: "Behavioral Health", body: "Care requiring parity-compliant coding across therapy and psychiatric services." },
];

const CHALLENGES = [
  "Complex bundling rules",
  "Strict documentation standards",
  "Heightened payer scrutiny",
];

type Benefit = { promise: string; body: string };

const CAPABILITIES: { n: string; icon: LucideIcon; service: string; benefits: Benefit[] }[] = [
  {
    n: "01",
    icon: Code2,
    service: "Medical Coding",
    benefits: [{
      promise: "Coding that matches your specialty",
      body: "Coders trained in the bundling, drug/infusion, and parity rules unique to your field.",
    }],
  },
  {
    n: "02",
    icon: FileCheck,
    service: "Billing Solutions",
    benefits: [{
      promise: "Faster access to care",
      body: "Prior authorization support reduces treatment delays for time-sensitive specialties.",
    }],
  },
  {
    n: "03",
    icon: ShieldCheck,
    service: "Auditing Solutions",
    benefits: [{
      promise: "Compliance that keeps pace",
      body: "Audit-first processes track frequent code and payer policy changes.",
    }],
  },
  {
    n: "04",
    icon: TrendingUp,
    service: "Risk Adjustment & HCC",
    benefits: [{
      promise: "Support for complex populations",
      body: "Risk adjustment and HCC coding for chronic and complex patients.",
    }],
  },
  {
    n: "05",
    icon: Database,
    service: "Electronic Data Management",
    benefits: [{
      promise: "Streamline electronic data management",
      body: "Fast, accurate processing of clinical notes, imaging reports, and treatment records keeps documentation current and audit-ready.",
    }],
  },
  {
    n: "06",
    icon: BarChart3,
    service: "RCM Analytics",
    benefits: [{
      promise: "Strengthen multi-specialty reporting",
      body: "Consolidated performance dashboards give groups spanning several specialties one clear view of coding accuracy and reimbursement trends.",
    }],
  },
];

const INDUSTRIES: { label: string; image: string }[] = [
  { label: "Primary Care", image: "/Primary Care.jpg" },
  { label: "Cardiology", image: "/Cardiology.jpg" },
  { label: "Orthopedics", image: "/Orthopedics.jpg" },
  { label: "Oncology", image: "/Oncology.jpg" },
  { label: "Gastroenterology", image: "/Gastroenterology.jpg" },
  { label: "Neurology", image: "/Neurology.jpg" },
  { label: "Dermatology", image: "/Dermatology.jpg" },
  { label: "Pediatrics", image: "/Pediatrics.jpg" },
  { label: "Surgery", image: "/Surgery.jpg" },
  { label: "Behavioral Health", image: "/Behavioral Health.jpg" },
];

/* ─────────────────────────────────────────────────────────────── */

export default function SpecialtyPracticesPage() {
  const [submitted, setSubmitted] = useState(false);
  const [expanded, setExpanded] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className={`${BODY} min-h-screen bg-white dark:bg-[#303841] text-[17px] font-normal leading-[1.68] text-[#0f0f0f] dark:text-[#EEEEEE] antialiased selection:bg-[#ffce00] selection:text-[#0f0f0f] max-[560px]:text-base`}>

      {/* ══════════════ HERO ══════════════ */}
      <section id="overview" className="relative overflow-hidden pt-20 sm:pt-24">
        <div className="flex flex-col items-stretch lg:min-h-[clamp(520px,55vh,760px)] lg:flex-row">

          {/* Left — copy */}
          <div className="relative flex flex-1 items-center overflow-hidden px-[clamp(20px,5vw,72px)] py-[clamp(40px,6vw,90px)] lg:basis-1/2">
            {/* dot grid, masked */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(rgba(15,15,15,0.07)_1.3px,transparent_1.3px)] bg-[length:26px_26px] [-webkit-mask-image:radial-gradient(circle_at_30%_40%,black,transparent_78%)] [mask-image:radial-gradient(circle_at_30%_40%,black,transparent_78%)]"
            />
            {/* decorative marks */}
            <img
              src="https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1785224665557%3A0.02961982318141332.png"
              alt="" aria-hidden="true"
              className="pointer-events-none absolute -left-10 -top-5 z-0 w-[clamp(90px,10vw,150px)] select-none max-[860px]:hidden"
            />
            <img
              src="https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1785224665557%3A0.02961982318141332.png"
              alt="" aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 -right-[4%] z-0 w-[clamp(90px,10vw,150px)] select-none max-[860px]:hidden"
            />

            <div className="relative z-10 ml-0 max-w-[620px] lg:ml-[22px]">
              <Reveal delay="delay-[80ms]">
                <h1 className={`${DISPLAY} max-w-[20ch] text-[clamp(2.4rem,5vw,3.8rem)] font-bold leading-[1.04] tracking-[-0.035em]`}>
                  Specialty Practices.
                </h1>
              </Reveal>

              <Reveal delay="delay-[160ms]">
                <p className={`${DISPLAY} mt-[1.3rem] max-w-[36ch] text-[clamp(1.05rem,1.7vw,1.35rem)] font-semibold leading-[1.28] tracking-[-0.01em]`}>
                  <Mark>Specialty-level coding expertise</Mark> for specialty-level care.
                </p>
              </Reveal>

              <Reveal delay="delay-[240ms]">
                <p className="mt-4 max-w-[60ch] text-[1.05rem] leading-[1.7] text-black/60 dark:text-[#A0B0BA]">
                  Every specialty carries its own bundling rules, documentation standards, and payer
                  scrutiny. Get it wrong, and it&apos;s not just a denied claim — it&apos;s a delay
                  in a patient&apos;s access to care.
                  {expanded && (
                    <>
                      {" "}Valerion provides specialized coding and revenue cycle expertise tailored
                      to the unique needs of specialty practices, helping maximize reimbursement
                      while maintaining compliance.
                    </>
                  )}
                  <br />
                  <button
                    type="button"
                    onClick={() => setExpanded((v) => !v)}
                    aria-expanded={expanded}
                    className={`${DISPLAY} mt-1 cursor-pointer text-[0.8rem] font-normal text-[#0f0f0f] dark:text-[#EEEEEE] underline decoration-[#e0af00] underline-offset-[3px] transition-colors hover:text-[#e0af00]`}
                  >
                    {expanded ? "Read less" : "Read more"}
                  </button>
                </p>
              </Reveal>

              {expanded && (
                <Reveal>
                  <ul className="mt-6 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                    {PARTNER_GOALS.map((goal) => (
                      <li key={goal} className="flex items-start gap-2.5">
                        <span className="mt-[7px] h-[7px] w-[7px] shrink-0 rotate-45 bg-[#ffce00]" />
                        <span className={`${DISPLAY} text-[0.95rem] font-semibold leading-snug tracking-[-0.01em]`}>
                          {goal}
                        </span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}

              <Reveal delay="delay-[400ms]">
                <div className="mt-[2.1rem] flex flex-wrap items-center gap-[1.4rem] max-[560px]:[&>a:first-child]:w-full max-[560px]:[&>a:first-child]:justify-center">
                  <Btn href="#contact">Talk to an Expert</Btn>
                  <Btn href="#solutions" variant="link">How Valerion Helps</Btn>
                </div>
              </Reveal>

              <Reveal delay="delay-[500ms]">
                <div className="mt-8 flex flex-wrap gap-x-[1.8rem] gap-y-[0.8rem]">
                  {["12 specialties supported", "Certified specialty coders", "Audit-first compliance"].map((m) => (
                    <div key={m} className={`${DISPLAY} inline-flex items-center gap-2 text-[0.8rem] font-semibold tracking-[0.02em] text-black/60 dark:text-[#A0B0BA]`}>
                      <span className="h-2 w-2 rotate-45 bg-[#ffce00]" />
                      {m}
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right — image */}
          <div className="relative min-h-[320px] flex-1 overflow-hidden max-lg:aspect-[16/10] lg:basis-1/2">
            <Image
              src="/4.jpg"
              alt="Specialty practice clinicians reviewing documentation and coding"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* ══════════════ SPECIALTIES ══════════════ */}
      <section id="who" className={`${SECTION} border-t ${LINE}`}>
        <div className={WRAP}>
          <Reveal>
            <div className="mb-[clamp(34px,5vw,58px)] max-w-[820px]">
              <Eyebrow code="01">Ideal for</Eyebrow>
              <h2 className={`${H2} mt-4`}>Deep expertise across every specialty.</h2>
              <p className="mt-[1.1rem] max-w-[60ch] text-[1.08rem] text-black/60 dark:text-[#A0B0BA]">
                Bundling logic, modifiers, and payer policy differ by field. Coders are assigned by
                specialty — never pooled.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-[clamp(14px,1.6vw,18px)] sm:grid-cols-2 lg:grid-cols-4">
            {SPECIALTIES.map((s, i) => (
              <Reveal key={s.title} delay={STAGGER_FAST[i]} className="h-full">
                <article className={`group h-full rounded-xl border ${LINE} bg-white dark:bg-[#3A4750] p-[clamp(20px,2.2vw,26px)] transition-all duration-300 hover:-translate-y-[5px] hover:border-[#0b0b0b] hover:bg-[#0b0b0b]`}>
                  <div className="mb-[1.1rem] flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#fff8dc] transition-colors duration-300 group-hover:bg-[#ffce00]">
                    <s.icon className="h-[22px] w-[22px] text-[#0f0f0f]" strokeWidth={1.7} />
                  </div>
                  <h3 className={`${DISPLAY} mb-2 text-[1.05rem] font-bold leading-snug tracking-[-0.015em] transition-colors duration-300 group-hover:text-white`}>
                    {s.title}
                  </h3>
                  <p className="text-[0.9rem] leading-[1.55] text-black/60 dark:text-[#A0B0BA] transition-colors duration-300 group-hover:text-white/65">
                    {s.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ CHALLENGES ══════════════ */}
      <section id="challenges" className={`${SECTION} border-y ${LINE} bg-[#F5F5F5] dark:bg-[#2C353D]`}>
        <div className={WRAP}>
          <Reveal>
            <div className="mb-[clamp(34px,5vw,58px)] max-w-[820px]">
              <Eyebrow code="02">Challenges we help solve</Eyebrow>
              <h2 className={`${H2} mt-4`}>Specialized care deserves specialized coding.</h2>
            </div>
          </Reveal>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {CHALLENGES.map((c, i) => (
              <Reveal key={c} delay={STAGGER[i]} className="h-full">
                <div className={`flex h-full items-center gap-[0.85rem] rounded-[11px] border ${LINE} bg-white dark:bg-[#3A4750] px-[1.15rem] py-[1.05rem] transition-all duration-[250ms] hover:-translate-y-1 hover:border-transparent hover:shadow-[0_18px_34px_-22px_rgba(0,0,0,0.3)]`}>
                  <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-[#ffce00]">
                    <Check className="h-[15px] w-[15px] text-[#0f0f0f]" strokeWidth={2.5} />
                  </span>
                  <span className={`${DISPLAY} text-[0.98rem] font-semibold leading-snug tracking-[-0.005em]`}>
                    {c}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ HOW VALERION HELPS ══════════════ */}
      <section id="solutions" className={SECTION}>
        <div className={WRAP}>
          <Reveal>
            <div className="mb-[clamp(34px,5vw,58px)] max-w-[820px]">
              <Eyebrow code="03">How Valerion helps</Eyebrow>
              <h2 className={`${H2} mt-4`}>Solutions built for specialty complexity.</h2>
            </div>
          </Reveal>

          <div className="grid gap-[clamp(16px,2vw,22px)] md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((c, i) => (
              <Reveal key={c.n} delay={STAGGER[i]} className="h-full">
                <article className={`group relative h-full overflow-hidden rounded-[14px] border ${LINE} bg-white dark:bg-[#3A4750] p-[clamp(24px,2.6vw,34px)] transition-all duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-[0_26px_46px_-26px_rgba(0,0,0,0.34)]`}>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_100%_0%,#fff8dc,transparent_55%)] opacity-0 transition-opacity duration-[350ms] group-hover:opacity-100"
                  />
                  <span className={`${DISPLAY} absolute right-[26px] top-[22px] z-10 text-[0.9rem] font-bold text-black/[0.25] dark:text-white/25`}>
                    {c.n}
                  </span>

                  <div className="relative z-10">
                    <div className="mb-[1.3rem] flex h-[54px] w-[54px] items-center justify-center rounded-xl bg-[#fff8dc] transition-all duration-300 group-hover:-rotate-6 group-hover:bg-[#ffce00]">
                      <c.icon className="h-[27px] w-[27px] text-[#0f0f0f]" strokeWidth={1.7} />
                    </div>

                    <p className={`${DISPLAY} mb-[1.1rem] text-[1rem] font-semibold uppercase tracking-[0.1em] text-black dark:text-[#EEEEEE]`}>
                      {c.service}
                    </p>

                    {/* One or more benefits, hairline-separated */}
                    <div className="flex flex-col">
                      {c.benefits.map((b, bi) => (
                        <div
                          key={b.promise}
                          className={bi > 0 ? `mt-[1.1rem] border-t ${LINE} pt-[1.1rem]` : ""}
                        >
                          <h3 className={`${DISPLAY} mb-[0.4rem] text-base font-bold leading-snug tracking-[-0.015em] text-black/40 dark:text-[#8EA0AA]`}>
                            {b.promise}
                          </h3>
                          <p className="text-[0.98rem] leading-[1.6] text-black dark:text-[#EEEEEE]">{b.body}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}

            {/* Feature banner — six cards fill two clean rows, so this spans the full width */}
            <Reveal delay="delay-[420ms]" className="md:col-span-2 lg:col-span-3">
              <article className="relative overflow-hidden rounded-[14px] border border-[#0b0b0b] bg-[#0b0b0b] p-[clamp(24px,2.6vw,34px)] text-white">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_140%_at_100%_0%,rgba(255,206,0,0.22),transparent_55%)]"
                />
                <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-[1.3rem]">
                    <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-xl bg-white/[0.09]">
                      <ArrowRight className="h-[27px] w-[27px] text-[#ffce00]" strokeWidth={1.7} />
                    </div>
                    <div>
                      <h3 className={`${DISPLAY} mb-[0.5rem] text-[clamp(1.18rem,1.7vw,1.42rem)] font-bold leading-snug tracking-[-0.015em] text-white`}>
                        Not sure where to start?
                      </h3>
                      <p className="max-w-[56ch] text-[0.98rem] leading-[1.6] text-white/[0.64]">
                        Tell us where your practice is under pressure, and we&apos;ll map the
                        highest-impact fixes first.
                      </p>
                    </div>
                  </div>

                  <a
                    href="#contact"
                    className={`${DISPLAY} group/link inline-flex w-fit shrink-0 items-center gap-2 border-b-2 border-transparent pb-0.5 text-[0.92rem] font-semibold text-[#ffce00] transition-colors duration-[250ms] hover:border-[#ffce00]`}
                  >
                    Talk to an Expert
                    <ArrowRight className="h-4 w-4 transition-transform duration-[250ms] group-hover/link:translate-x-[5px]" />
                  </a>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══════════════ INDUSTRIES ══════════════ */}
      <section id="industries" className={`${SECTION} border-y ${LINE} bg-[#F5F5F5] dark:bg-[#2C353D]`}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[4%] top-[10%] z-0 h-[120px] w-[120px] rounded-full border-2 border-[#ffce00] opacity-50"
        />
        <div className={WRAP}>
          <Reveal>
            <div className="mb-[clamp(34px,5vw,58px)] max-w-[820px]">
              <Eyebrow code="04">Industries we support</Eyebrow>
              <h2 className={`${H2} mt-4`}>Specialty coding across the board.</h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
            {INDUSTRIES.map((ind, i) => (
              <Reveal key={ind.label} delay={STAGGER_FAST[i]}>
                <div className={`group relative aspect-video overflow-hidden rounded-lg border ${LINE} transition-all duration-[280ms] hover:-translate-y-[3px]`}>
                  <Image
                    src={ind.image}
                    alt={ind.label}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover transition-transform duration-[450ms] group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-black/50 transition-colors duration-[280ms] group-hover:bg-black/60" />
                  <div className="absolute inset-0 flex items-center justify-center p-2 text-center">
                    <span className={`${DISPLAY} text-[0.78rem] font-semibold leading-snug tracking-[-0.01em] text-white [text-shadow:0_1px_4px_rgba(0,0,0,0.7)]`}>
                      {ind.label}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ OUTCOMES ══════════════ */}
      <section id="outcomes" className="relative overflow-hidden bg-[#ffb700] text-[#0f0f0f]">
        <div className={`${WRAP} py-[clamp(56px,7vw,104px)]`}>
          <Reveal>
            <span className={`${DISPLAY} inline-flex items-center gap-[0.7em] text-[0.72rem] font-semibold uppercase tracking-[0.24em]`}>
              <span className="inline-flex items-center justify-center rounded-sm bg-[#0f0f0f] px-[0.5em] py-[0.28em] text-[0.66rem] font-bold tracking-[0.05em] text-[#ffb700]">
                05
              </span>
              What you can expect
            </span>
          </Reveal>

          <Reveal delay="delay-[70ms]">
            <h2 className={`${DISPLAY} mt-4 max-w-[20ch] text-[clamp(1.9rem,4.2vw,3.2rem)] font-bold leading-[1.02] tracking-[-0.03em]`}>
              Outcomes your specialty can measure.
            </h2>
          </Reveal>

          {/* Your brief supplied only this statement for the band — no checklist.
              If you send bullets later, they drop in below as a 3-column grid. */}
          <Reveal delay="delay-[140ms]">
            <blockquote className={`${DISPLAY} mt-[clamp(24px,3vw,36px)] max-w-[72ch] border-l-2 border-[#0f0f0f] pl-6 text-[clamp(1.15rem,2vw,1.5rem)] font-semibold leading-[1.45] tracking-[-0.015em] text-black/80`}>
              Our team gives clinicians documentation support that reflects the true complexity of
              their care, and gives leadership a partner that flexes across sub-specialties as the
              practice grows — meaning fewer delays standing between patients and their next
              appointment.
            </blockquote>
          </Reveal>

          <Reveal delay="delay-[200ms]">
            <div className="mt-[clamp(34px,4.5vw,52px)] flex max-[560px]:[&>a]:w-full max-[560px]:[&>a]:justify-center">
              <Btn href="#contact">Talk to an Expert</Btn>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════ CLOSING ══════════════ */}
      <section id="future" className="relative overflow-hidden bg-[#0b0b0b] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[length:46px_46px] [-webkit-mask-image:radial-gradient(circle_at_72%_40%,black,transparent_76%)] [mask-image:radial-gradient(circle_at_72%_40%,black,transparent_76%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[90px] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full border-[1.5px] border-dashed border-[#ffce00]/[0.28]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-5 top-1/2 h-[280px] w-[280px] -translate-y-1/2 rounded-full border-[1.5px] border-dashed border-white/[0.12]"
        />

        <div className={`${WRAP} z-10 py-[clamp(72px,11vw,146px)]`}>
          <div className="grid items-center gap-[clamp(32px,5vw,64px)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.9fr)]">

            <div>
              <Reveal>
                <svg viewBox="0 0 170 38" aria-hidden="true" className="mb-6 h-[38px] w-[170px]">
                  <path
                    d="M0,20 H60 l6,-14 l8,28 l6,-20 l5,6 H170"
                    fill="none" stroke="#ffb700" strokeWidth="2.5"
                    strokeLinecap="round" strokeLinejoin="round"
                  />
                </svg>
                <Eyebrow code="06" tone="dark">Get started</Eyebrow>
              </Reveal>

              <Reveal delay="delay-[80ms]">
                <h2 className={`${DISPLAY} mt-4 max-w-[18ch] text-[clamp(2.1rem,5.2vw,4.2rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[#ffce00]`}>
                  Let&apos;s talk about the support your specialty needs.
                </h2>
              </Reveal>

              <Reveal delay="delay-[160ms]">
                <p className="mt-[clamp(20px,3vw,32px)] max-w-[56ch] text-[1.1rem] leading-[1.7] text-white/[0.72]">
                  Tell us which specialties you run and where the friction sits — bundling,
                  prior authorization, or audit exposure — and we&apos;ll show you what the first
                  ninety days would look like.
                </p>
              </Reveal>

              <Reveal delay="delay-[240ms]">
                <div className="mt-[clamp(34px,5vw,52px)] flex max-[560px]:[&>a]:w-full max-[560px]:[&>a]:justify-center">
                  <Btn href="#contact" variant="yellow">Get in Touch</Btn>
                </div>
              </Reveal>
            </div>

            {/* Form */}
            <Reveal delay="delay-[160ms]">
              <div
                id="contact"
                className="rounded-2xl border border-white/[0.14] bg-white/[0.04] p-[clamp(26px,3vw,36px)] backdrop-blur-[6px]"
              >
                <h3 className={`${DISPLAY} mb-1.5 text-[clamp(1.2rem,1.8vw,1.4rem)] font-bold tracking-[-0.015em] text-white`}>
                  Talk to an expert
                </h3>
                <p className="mb-[1.6rem] text-[0.92rem] text-white/60">
                  Share a few details and our team will reach out shortly.
                </p>

                {submitted ? (
                  <p className={`${DISPLAY} text-[0.86rem] font-semibold text-[#ffce00]`}>
                    Thanks — we&apos;ll be in touch soon.
                  </p>
                ) : (
                  <form onSubmit={handleSubmit}>
                    {[
                      { id: "sp-name", label: "Name", type: "text", placeholder: "Jane Smith", autoComplete: "name", name: "name" },
                      { id: "sp-email", label: "Work email", type: "email", placeholder: "jane@practice.com", autoComplete: "email", name: "email" },
                      { id: "sp-phone", label: "Phone number", type: "tel", placeholder: "(555) 123-4567", autoComplete: "tel", name: "phone" },
                      { id: "sp-org", label: "Practice & specialty", type: "text", placeholder: "Organization name", autoComplete: "organization", name: "organization" },
                    ].map((f) => (
                      <div key={f.id} className="mb-[1.05rem]">
                        <label
                          htmlFor={f.id}
                          className={`${DISPLAY} mb-2 block text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-white/50`}
                        >
                          {f.label}
                        </label>
                        <input
                          id={f.id}
                          name={f.name}
                          type={f.type}
                          placeholder={f.placeholder}
                          autoComplete={f.autoComplete}
                          required
                          className={`${BODY} w-full rounded-lg border-[1.5px] border-white/[0.16] bg-white/[0.06] px-4 py-[0.85rem] text-[0.95rem] text-white transition-colors duration-[250ms] placeholder:text-white/30 focus:border-[#ffce00] focus:bg-white/[0.09] focus:outline-none`}
                        />
                      </div>
                    ))}

                    <Btn type="submit" className="mt-2 w-full justify-center">Submit</Btn>
                  </form>
                )}
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* ══════════════ FOOTER ══════════════ */}
      {/* <footer className="border-t border-white/[0.12] bg-[#0b0b0b] text-white">
        <div className={`${WRAP} py-[clamp(46px,6vw,68px)]`}>
          <div className="flex flex-wrap justify-between gap-8">
            <div>
              <div className={`${DISPLAY} flex items-center gap-[0.6rem] text-[1.06rem] font-bold tracking-[-0.01em] text-white`}>
                <svg viewBox="0 0 26 26" fill="none" aria-hidden="true" className="h-[26px] w-[26px] shrink-0">
                  <rect width="26" height="26" rx="5" fill="#ffce00" />
                  <path
                    d="M4 14h4l2-5 3 9 2.5-6 1.5 2H22"
                    stroke="#0b0b0b" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round"
                  />
                </svg>
                Valerion&nbsp;Health
              </div>
              <p className={`${DISPLAY} mt-[0.9rem] max-w-[34ch] text-[0.86rem] font-normal tracking-[0.02em] text-white/60`}>
                Revenue cycle &amp; health information management, built on partnership — for
                healthcare organizations across the United States.
              </p>
            </div>

            <div className="text-left sm:text-right">
              <div className={`${DISPLAY} mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white/50`}>
                Get in touch
              </div>
              <a
                href="mailto:hello@valerionhealth.com"
                className={`${DISPLAY} border-b-2 border-[#ffce00] pb-0.5 text-[1.05rem] font-semibold`}
              >
                hello@valerionhealth.com
              </a>
              <div className="mt-[0.9rem] text-[0.9rem] text-white/[0.55]">United States</div>
            </div>
          </div>

          <div className={`${DISPLAY} mt-[clamp(34px,5vw,54px)] flex flex-wrap justify-between gap-4 border-t border-white/[0.12] pt-[1.6rem] text-[0.74rem] uppercase tracking-[0.06em] text-white/50`}>
            <span>&copy; {new Date().getFullYear()} Valerion Health</span>
            <span>Expertise · Innovation · Partnership</span>
          </div>
        </div>
      </footer> */}
    </div>
  );
}