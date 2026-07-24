"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Valerion signature backdrop — a faint double-V watermark with a yellow scan
 * line sweeping end-to-end. Drop it into any dark (`bg-[#2C353D]`) section as an
 * `absolute inset-0` layer to give that section the brand identity treatment.
 *
 * Content must sit in a sibling with `relative z-10`.
 */
export default function ScanBackdrop({
  speed = 5.5,
  vvOpacity = 0.05,
}: {
  /** Seconds for one left→right→left round trip. */
  speed?: number;
  /** Opacity of the double-V watermark. */
  vvOpacity?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* centred double-V watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(640px,120vw)]" style={{ opacity: vvOpacity }}>
        <svg viewBox="0 0 100 110" fill="none" className="w-full h-auto">
          <path d="M34 20 L50 50 L66 20" stroke="#FFC717" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M26 46 L50 92 L74 46" stroke="#FFC717" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* top glow */}
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(255,199,23,0.10) 0%, transparent 60%)" }} />

      {/* horizontal scanner sweeping end-to-end */}
      {!reduce && (
        <>
          <motion.div className="absolute top-0 bottom-0 w-40"
            style={{ background: "linear-gradient(90deg, transparent, rgba(255,199,23,0.14), transparent)" }}
            initial={{ left: "-10%" }} animate={{ left: ["-10%", "100%", "-10%"] }}
            transition={{ duration: speed, repeat: Infinity, ease: "easeInOut" }} />
          <motion.div className="absolute top-0 bottom-0 w-[2px]"
            style={{ background: "linear-gradient(180deg, transparent, #FFC717, transparent)", boxShadow: "0 0 16px 2px rgba(255,199,23,0.6)" }}
            initial={{ left: "0%" }} animate={{ left: ["0%", "100%", "0%"] }}
            transition={{ duration: speed, repeat: Infinity, ease: "easeInOut" }} />
        </>
      )}
    </div>
  );
}
