import { clsx } from "clsx";

/**
 * Neutral section eyebrow chip.
 * Yellow is reduced to a single accent dot so the brand colour reads as an
 * accent across the page instead of flooding every section header.
 */
export default function SectionBadge({
  children,
  className,
  onDark = false,
  variant = "pill",
  code,
}: {
  children: React.ReactNode;
  className?: string;
  /** Use on permanently-dark bands (same styling in both themes) so text stays readable. */
  onDark?: boolean;
  /** "eyebrow" matches the numbered-code badge used before headings on the About Us page. */
  variant?: "pill" | "eyebrow";
  /** Two-digit section number shown in the yellow chip (eyebrow variant only). */
  code?: string;
}) {
  if (variant === "eyebrow") {
    return (
      <div
        className={clsx(
          "inline-flex items-center gap-[0.7em] font-semibold text-xs uppercase tracking-[0.24em]",
          onDark ? "text-[#B0BFC8]" : "text-[#3A4750] dark:text-[#B0BFC8]",
          className
        )}
      >
        {code && (
          <span className="inline-flex items-center justify-center bg-[#FFB700] text-[#1a1a1a] font-bold text-[0.66rem] tracking-normal px-[0.5em] py-[0.28em] rounded-sm">
            {code}
          </span>
        )}
        {children}
      </div>
    );
  }

  return (
    <div
      className={clsx(
        "inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium",
        onDark
          ? "bg-white/[0.06] border border-white/10 text-[#B0BFC8]"
          : "bg-[#303841]/[0.05] dark:bg-white/[0.06] border border-[#303841]/10 dark:border-white/10 text-[#3A4750] dark:text-[#B0BFC8]",
        className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#FFB700]" />
      {children}
    </div>
  );
}
