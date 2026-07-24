"use client";

import { motion, useReducedMotion } from "framer-motion";

const SHIELD_PATH = "M50 5 L90 21 V57 C90 88 71 106 50 114 C29 106 10 88 10 57 V21 Z";

/**
 * Shield geometry as a reusable brand motif.
 *
 *  variant="full"    — the complete emblem (shield + V + sparkle). Use sparingly;
 *                      it echoes the navbar logo, so keep it small (badges, chips).
 *  variant="outline" — edges only: the shield silhouette as line-art. This is the
 *                      preferred identity device — abstract, scalable, never a
 *                      literal copy of the logo. Use large, as frames / watermarks.
 */
export default function ValerionShield({
  className,
  variant = "full",
  animated = true,
  stroke = "#FFC717",
  strokeWidth,
}: {
  className?: string;
  variant?: "full" | "outline";
  animated?: boolean;
  stroke?: string;
  strokeWidth?: number;
}) {
  const reduce = useReducedMotion();
  const draw = animated && !reduce;
  const ease = [0.22, 1, 0.36, 1] as const;

  if (variant === "outline") {
    return (
      <svg viewBox="0 0 100 120" className={className} fill="none" aria-hidden="true">
        <motion.path
          d={SHIELD_PATH}
          stroke={stroke}
          strokeWidth={strokeWidth ?? 2}
          strokeLinejoin="round"
          initial={draw ? { pathLength: 0, opacity: 0 } : false}
          animate={draw ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 1.4, ease }}
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 120" className={className} fill="none" aria-hidden="true">
      <motion.path
        d={SHIELD_PATH}
        className="fill-[#303841] dark:fill-[#2C353D]"
        stroke={stroke}
        strokeWidth={strokeWidth ?? 4}
        initial={draw ? { pathLength: 0, opacity: 0 } : false}
        animate={draw ? { pathLength: 1, opacity: 1 } : {}}
        transition={{ duration: 0.9, ease }}
      />
      <motion.path
        d="M32 40 L50 80 L68 40"
        stroke={stroke}
        strokeWidth={7}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={draw ? { pathLength: 0 } : false}
        animate={draw ? { pathLength: 1 } : {}}
        transition={{ duration: 0.7, delay: 0.5, ease }}
      />
      <motion.path
        d="M69 27 L71.5 33 L77.5 35.5 L71.5 38 L69 44 L66.5 38 L60.5 35.5 L66.5 33 Z"
        fill="#FFFFFF"
        initial={draw ? { scale: 0, opacity: 0 } : false}
        animate={draw ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 0.4, delay: 1.15, ease: "backOut" }}
        style={{ transformOrigin: "69px 35px" }}
      />
    </svg>
  );
}
