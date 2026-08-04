/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import {
  ArrowRight, Check, Stethoscope, Users, Network,
  FileCheck, FileText, Code2, BarChart3,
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
}: { href?: string; children: ReactNode; variant?: "ink" | "yellow"; className?: string; type?: "submit" }) {
  const base = `${DISPLAY} group inline-flex cursor-pointer items-center gap-[0.6rem] rounded-sm border-[1.5px] px-[1.6rem] py-[0.95rem] text-[0.92rem] font-semibold tracking-[0.01em] transition-all duration-[250ms] hover:-translate-y-0.5`;
  const skin =
    variant === "yellow"
      ? "border-[#ffce00] bg-[#ffce00] text-[#0f0f0f] hover:border-white hover:bg-white"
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
  "Streamline clinical & administrative workflows",
  "Improve reimbursement",
  "Reduce operational inefficiencies",
];

const PRACTICE_TYPES = [
  {
    icon: Stethoscope,
    title: "Primary Care Practices",
    body: "Where patients go for routine checkups, preventive care, and general health concerns — usually their first point of contact with the healthcare system.",
  },
  {
    icon: Users,
    title: "Multi-Specialty Medical Groups",
    body: "A single organization housing physicians from several specialties — cardiology, orthopedics, dermatology — who share administrative and business operations.",
  },
  {
    icon: Network,
    title: "Independent Physician Associations",
    body: "A network of independent physicians or practices joining together to negotiate payer contracts or share resources, while remaining individually owned.",
  },
];

const CHALLENGES = [
  "Payer complexity",
  "Staffing gaps",
  "Rising claim denials",
];

type Benefit = { promise: string; body: string };

const CAPABILITIES: { n: string; icon: typeof FileCheck; service: string; benefits: Benefit[] }[] = [
  {
    n: "01",
    icon: FileCheck,
    service: "Billing Solutions",
    benefits: [
      {
        promise: "Simplify patient access",
        body: "Faster eligibility verification and prior authorization mean fewer delays and a smoother first impression.",
      },
      {
        promise: "Improve patient billing & collections",
        body: "Clear, accurate statements reduce patient confusion, cut down on follow-up calls, and lower bad-debt write-offs.",
      },
    ],
  },
  {
    n: "02",
    icon: FileText,
    service: "Clinical Documentation (CDI)",
    benefits: [
      {
        promise: "Sharpen coding & documentation",
        body: "Accurate, compliant coding protects reimbursement and keeps you audit-ready.",
      },
      {
        promise: "Strengthen financial performance",
        body: "Tighter billing, payment posting, and A/R management improve cash flow.",
      },
    ],
  },
  {
    n: "03",
    icon: Code2,
    service: "Medical Coding",
    benefits: [
      {
        promise: "Scale with confidence",
        body: "Add locations or services without adding administrative weight.",
      },
    ],
  },
  {
    n: "04",
    icon: BarChart3,
    service: "RCM Analytics",
    benefits: [
      {
        promise: "Strengthen payer contract performance",
        body: "Data-driven reimbursement insights help IPAs track payer trends and negotiate stronger contracts from a position of clarity.",
      },
    ],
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

const OUTCOMES = [
  "Fewer delays at the front door",
  "Stronger, more defensible reimbursement",
  "Improved cash flow",
  "One clear view across every location",
  "Fewer patient billing disputes",
];

/* ─────────────────────────────────────────────────────────────── */

export default function PhysicianGroupsPage() {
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
                  Physician Groups &amp; Medical Practices.
                </h1>
              </Reveal>

              <Reveal delay="delay-[160ms]">
                <p className={`${DISPLAY} mt-[1.3rem] max-w-[36ch] text-[clamp(1.05rem,1.7vw,1.35rem)] font-semibold leading-[1.28] tracking-[-0.01em]`}>
                  Helping physician practices <Mark>simplify revenue cycle management</Mark>.
                </p>
              </Reveal>

              <Reveal delay="delay-[240ms]">
                <p className="mt-4 max-w-[60ch] text-[1.05rem] leading-[1.7] text-black/60 dark:text-[#A0B0BA]">
                  Running a great practice means balancing patient care with business realities —
                  payer complexity, staffing gaps, and rising denials that eat into both time and
                  revenue.
                  {expanded && (
                    <>
                      {" "}Valerion Health helps physician groups and medical practices streamline
                      clinical and administrative workflows, improve reimbursement, and reduce
                      operational inefficiencies.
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
                <div className="mt-[2.1rem] flex flex-wrap items-center gap-[1.4rem] max-[560px]:[&>a]:w-full max-[560px]:[&>a]:justify-center">
                  <Btn href="#contact">Talk to an Expert</Btn>
                </div>
              </Reveal>

              <Reveal delay="delay-[500ms]">
                <div className="mt-8 flex flex-wrap gap-x-[1.8rem] gap-y-[0.8rem]">
                  {["30+ specialties", "Certified coders", "End-to-end RCM"].map((m) => (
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
              src="/2.jpg"
              alt="Physicians and practice staff reviewing revenue cycle performance"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* ══════════════ PRACTICE TYPES ══════════════ */}
      <section id="who" className={`${SECTION} border-t ${LINE}`}>
        <div className={WRAP}>
          <Reveal>
            <div className="mb-[clamp(34px,5vw,58px)] max-w-[820px]">
              <Eyebrow code="01">Who we serve</Eyebrow>
              <h2 className={`${H2} mt-4`}>Built for practices of every shape.</h2>
              <p className="mt-[1.1rem] max-w-[60ch] text-[1.08rem] text-black/60 dark:text-[#A0B0BA]">
                Ownership models and service lines differ. The engagement flexes to match — the
                standard of accuracy does not.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-[clamp(14px,1.6vw,18px)] sm:grid-cols-2 lg:grid-cols-3">
            {PRACTICE_TYPES.map((t, i) => (
              <Reveal key={t.title} delay={STAGGER[i]} className="h-full">
                <article className={`group h-full rounded-xl border ${LINE} bg-white dark:bg-[#3A4750] p-[clamp(22px,2.4vw,30px)] transition-all duration-300 hover:-translate-y-[5px] hover:border-[#0b0b0b] hover:bg-[#0b0b0b]`}>
                  <div className="mb-[1.1rem] flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#fff8dc] transition-colors duration-300 group-hover:bg-[#ffce00]">
                    <t.icon className="h-[22px] w-[22px] text-[#0f0f0f]" strokeWidth={1.7} />
                  </div>
                  <h3 className={`${DISPLAY} mb-2 text-[1.1rem] font-bold leading-snug tracking-[-0.015em] transition-colors duration-300 group-hover:text-white`}>
                    {t.title}
                  </h3>
                  <p className="text-[0.95rem] leading-[1.6] text-black/60 dark:text-[#A0B0BA] transition-colors duration-300 group-hover:text-white/65">
                    {t.body}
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
              <h2 className={`${H2} mt-4`}>Growing practices carry growing complexity.</h2>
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
              <h2 className={`${H2} mt-4`}>Solutions built for growing practices.</h2>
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

            {/* Feature card — fills the remaining slots on the last row */}
            <Reveal delay="delay-[280ms]" className="h-full md:col-span-2">
              <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-[14px] border border-[#0b0b0b] bg-[#0b0b0b] p-[clamp(24px,2.6vw,34px)] text-white">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_100%_0%,rgba(255,206,0,0.22),transparent_55%)]"
                />
                <div className="relative z-10">
                  <div className="mb-[1.3rem] flex h-[54px] w-[54px] items-center justify-center rounded-xl bg-white/[0.09]">
                    <ArrowRight className="h-[27px] w-[27px] text-[#ffce00]" strokeWidth={1.7} />
                  </div>
                  <h3 className={`${DISPLAY} mb-[0.7rem] text-[clamp(1.18rem,1.7vw,1.42rem)] font-bold leading-snug tracking-[-0.015em] text-white`}>
                    Not sure where to start?
                  </h3>
                  <p className="mb-[1.4rem] max-w-[52ch] text-[0.98rem] leading-[1.6] text-white/[0.64]">
                    Tell us where your practice is under pressure, and we&apos;ll map the
                    highest-impact fixes first.
                  </p>
                </div>
                <a
                  href="#contact"
                  className={`${DISPLAY} group/link relative z-10 inline-flex w-fit items-center gap-2 border-b-2 border-transparent pb-0.5 text-[0.92rem] font-semibold text-[#ffce00] transition-colors duration-[250ms] hover:border-[#ffce00]`}
                >
                  Talk to an Expert
                  <ArrowRight className="h-4 w-4 transition-transform duration-[250ms] group-hover/link:translate-x-[5px]" />
                </a>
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
              <Reveal
                key={ind.label}
                delay={["", "delay-[40ms]", "delay-[80ms]", "delay-[120ms]", "delay-[160ms]", "delay-[200ms]", "delay-[240ms]", "delay-[280ms]", "delay-[320ms]", "delay-[360ms]"][i]}
              >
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
              Outcomes your practice can measure.
            </h2>
          </Reveal>

          <Reveal delay="delay-[140ms]">
            <blockquote className={`${DISPLAY} mb-[clamp(30px,4vw,48px)] mt-[clamp(20px,2.5vw,30px)] max-w-[64ch] border-l-2 border-[#0f0f0f] pl-5 text-[clamp(1.05rem,1.6vw,1.22rem)] font-semibold leading-[1.5] tracking-[-0.01em] text-black/75`}>
              Our team works as an extension of yours — end-to-end, from patient access through
              denial prevention and reporting — so your physicians spend more time with patients
              and less time on paperwork.
            </blockquote>
          </Reveal>

          <div className="grid gap-x-[clamp(16px,2.5vw,26px)] sm:grid-cols-2 lg:grid-cols-3">
            {OUTCOMES.map((o, i) => (
              <Reveal key={o} delay={["", "delay-[60ms]", "delay-[120ms]", "delay-[180ms]", "delay-[240ms]"][i]}>
                <div className="flex items-center gap-[0.85rem] border-t-[1.5px] border-black/[0.18] py-[1.15rem]">
                  <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-[#0f0f0f]">
                    <Check className="h-[15px] w-[15px] text-[#ffce00]" strokeWidth={2.5} />
                  </span>
                  <span className={`${DISPLAY} text-[1.02rem] font-semibold leading-snug tracking-[-0.01em]`}>
                    {o}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>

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
                <h2 className={`${DISPLAY} mt-4 max-w-[16ch] text-[clamp(2.1rem,5.2vw,4.2rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[#ffce00]`}>
                  Let&apos;s simplify your revenue cycle.
                </h2>
              </Reveal>

              <Reveal delay="delay-[160ms]">
                <p className="mt-[clamp(20px,3vw,32px)] max-w-[56ch] text-[1.1rem] leading-[1.7] text-white/[0.72]">
                  Tell us where the friction is — front-door delays, denials, or reporting you
                  can&apos;t see across locations — and we&apos;ll show you what the first ninety
                  days would look like.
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
                      { id: "pg-name", label: "Name", type: "text", placeholder: "Jane Smith", autoComplete: "name", name: "name" },
                      { id: "pg-email", label: "Work email", type: "email", placeholder: "jane@practice.com", autoComplete: "email", name: "email" },
                      { id: "pg-phone", label: "Phone number", type: "tel", placeholder: "(555) 123-4567", autoComplete: "tel", name: "phone" },
                      { id: "pg-org", label: "Practice or group", type: "text", placeholder: "Organization name", autoComplete: "organization", name: "organization" },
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