import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-[#303841] px-6 text-center">
      <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FFC717]/10 border border-[#FFC717]/20 rounded-full text-xs text-[#303841] dark:text-[#FFC717] mb-6">
        404
      </div>
      <h1 className="text-5xl md:text-6xl font-black text-[#303841] dark:text-white mb-4 leading-tight">
        Page Not Found
      </h1>
      <p className="text-[#3A4750] dark:text-[#A0B0BA] text-base mb-10 max-w-sm leading-relaxed">
        This page doesn&apos;t exist yet. Head back to the homepage or explore our solutions.
      </p>
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <Link
          href="/"
          className="flex items-center gap-2 px-8 py-4 bg-[#FFC717] text-black font-bold rounded-xl
                     hover:bg-[#e0b010] transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]"
        >
          Back to Home
        </Link>
        <Link
          href="/contact"
          className="flex items-center gap-2 px-8 py-4 border border-[#D4D4D4] dark:border-[#445060]
                     text-[#3A4750] dark:text-[#A0B0BA] rounded-xl hover:border-[#FFC717]/50
                     hover:text-[#303841] dark:hover:text-[#EEEEEE] transition-all duration-200"
        >
          Contact Us
        </Link>
      </div>
    </main>
  );
}
