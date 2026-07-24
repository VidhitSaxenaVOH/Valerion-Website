"use client";

import { motion, useReducedMotion } from "framer-motion";

/* Shield silhouette (shared geometry) */
const SHIELD_PATH = "M50 5 L90 21 V57 C90 88 71 106 50 114 C29 106 10 88 10 57 V21 Z";

/* The Valerion double-V: two descending chevrons.
   Redrawn as vector so it can take the brand yellow and animate. */
const V_TOP = "M34 20 L50 50 L66 20";
const V_BOTTOM = "M26 46 L50 92 L74 46";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Valerion identity mark — the double-V, optionally seated in a shield.
 *
 *  variant="vv"    — the two chevrons alone.
 *  variant="crest" — the double-V inside a line-art shield (edges only). Preferred
 *                    signature: shield form + the VV, without copying the full logo.
 *
 * On mount the chevrons "descend" (draw + drop) to echo the downward arrows.
 */
export default function ValerionMark({
  className,
  variant = "crest",
  color = "#FFC717",
  vvColor,
  animated = true,
  shieldStroke = 2,
}: {
  className?: string;
  variant?: "vv" | "crest";
  /** Shield-edge colour (crest variant). */
  color?: string;
  /** Chevron colour; falls back to `color`. Lets the VV differ from the shield. */
  vvColor?: string;
  animated?: boolean;
  shieldStroke?: number;
}) {
  const reduce = useReducedMotion();
  const draw = animated && !reduce;
  const chevron = vvColor ?? color;

  const Chevrons = (
    <>
      <motion.path
        d={V_TOP}
        stroke={chevron}
        strokeWidth={11}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.9}
        initial={draw ? { pathLength: 0, y: -8, opacity: 0 } : false}
        animate={draw ? { pathLength: 1, y: 0, opacity: 0.9 } : {}}
        transition={{ duration: 0.6, delay: 0.15, ease }}
      />
      <motion.path
        d={V_BOTTOM}
        stroke={chevron}
        strokeWidth={12}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={draw ? { pathLength: 0, y: -8, opacity: 0 } : false}
        animate={draw ? { pathLength: 1, y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.7, delay: 0.35, ease }}
      />
    </>
  );

  if (variant === "vv") {
    return (
      <svg viewBox="0 0 100 110" className={className} fill="none" aria-hidden="true">
        {Chevrons}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 120" className={className} fill="none" aria-hidden="true">
      <motion.path
        d={SHIELD_PATH}
        stroke={color}
        strokeWidth={shieldStroke}
        strokeLinejoin="round"
        strokeOpacity={0.85}
        initial={draw ? { pathLength: 0, opacity: 0 } : false}
        animate={draw ? { pathLength: 1, opacity: 1 } : {}}
        transition={{ duration: 1.2, ease }}
      />
      {/* double-V nudged up so it sits centred in the shield body */}
      <g transform="translate(0,8)">{Chevrons}</g>
    </svg>
  );
}
