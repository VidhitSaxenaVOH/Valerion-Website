"use client";

import { HeroCrest, HeroPortal, HeroDescent, HeroLedger, type HeroProps } from "@/components/hero/HeroVariants";

/* Same content feeds every variant, so the comparison is apples-to-apples. */
const content: HeroProps = {
  eyebrow: "Solutions · EDM",
  titleLead: "Electronic Data",
  titleAccent: "Management",
  subtitle: "Transform healthcare documents into organized, accessible, and actionable information.",
  ctaLabel: "Talk to an EDM Expert",
  ctaHref: "/contact#demo",
};

function Label({ tag, name, note }: { tag: string; name: string; note: string }) {
  return (
    <div className="sticky top-0 z-30 bg-[#FFC717] text-black px-6 py-2.5 flex flex-wrap items-baseline gap-x-3 gap-y-0.5 border-b border-black/10">
      <span className="text-xs font-black tracking-widest uppercase">{tag}</span>
      <span className="text-sm font-bold">{name}</span>
      <span className="text-xs font-medium opacity-70">{note}</span>
    </div>
  );
}

export default function HeroLab() {
  return (
    <main>
      <Label tag="I" name="Crest" note="Double-V inside a line-art shield · centerpiece · recommended" />
      <HeroCrest {...content} />

      <Label tag="J" name="Portal" note="Panel cut to shield shape · double-V + scanning line inside · light/dark" />
      <HeroPortal {...content} />

      <Label tag="K" name="Descent" note="Giant faint VV watermark + descending chevrons · motion-forward" />
      <HeroDescent {...content} />

      <Label tag="L" name="Ledger (light)" note="Split-Ledger B on light bg · double-V panel + faint VV watermark" />
      <HeroLedger {...content} />

      <div className="bg-[#303841] text-center py-10 px-6">
        <p className="text-sm text-[#A0B0BA]">
          Each pairs the double-V with the shield form. Tell me a letter (I / J / K) and I&apos;ll wire it
          into the EDM hero as the site-wide signature.
        </p>
      </div>
    </main>
  );
}
