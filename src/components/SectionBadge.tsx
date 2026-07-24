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
}: {
  children: React.ReactNode;
  className?: string;
  /** Use on permanently-dark bands (same styling in both themes) so text stays readable. */
  onDark?: boolean;
}) {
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
      <span className="w-1.5 h-1.5 rounded-full bg-[#FFC717]" />
      {children}
    </div>
  );
}
