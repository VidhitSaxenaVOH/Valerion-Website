"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./ThemeProvider";

const solutions = [
  { label: "Medical Coding", href: "/solutions/medical-coding" },
  { label: "Billing Solutions", href: "/solutions/billing" },
  { label: "Auditing Solutions", href: "/solutions/auditing" },
  { label: "CDI", href: "/solutions/cdi" },
  { label: "Risk Adjustment & HCC", href: "/solutions/risk-adjustment" },
  { label: "RCM Analytics", href: "/solutions/analytics" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 dark:bg-[#303841]/95 backdrop-blur-md border-b border-[#e4e4e7] dark:border-[#3A4750] shadow-[0_1px_12px_rgba(0,0,0,0.06)] dark:shadow-none"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 bg-[#f5c518] rounded-sm flex items-center justify-center">
            <span className="text-black font-black text-sm">V</span>
          </div>
          <span className="font-bold text-[#303841] dark:text-white text-lg tracking-tight">
            valerion<span className="text-[#f5c518]">health</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          <Link
            href="/our-story"
            className="px-4 py-2 text-sm text-[#3A4750] dark:text-[#B0BFC8] hover:text-[#303841] dark:hover:text-white transition-colors"
          >
            Our Story
          </Link>

          {/* Solutions dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setSolutionsOpen(true)}
            onMouseLeave={() => setSolutionsOpen(false)}
          >
            <button className="flex items-center gap-1 px-4 py-2 text-sm text-[#3A4750] dark:text-[#B0BFC8] hover:text-[#303841] dark:hover:text-white transition-colors">
              Solutions
              <motion.span
                animate={{ rotate: solutionsOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="inline-flex"
              >
                <ChevronDown size={14} />
              </motion.span>
            </button>

            <AnimatePresence>
              {solutionsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.97 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="absolute top-full left-0 mt-1 w-52 bg-[#EEEEEE] dark:bg-[#303841] border border-[#e4e4e7] dark:border-[#3A4750] rounded-lg py-2 shadow-xl dark:shadow-2xl origin-top"
                >
                  {solutions.map((s, i) => (
                    <motion.div
                      key={s.href}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.03, duration: 0.15 }}
                    >
                      <Link
                        href={s.href}
                        className="block px-4 py-2 text-sm text-[#3A4750] dark:text-[#B0BFC8] hover:text-[#303841] dark:hover:text-white hover:bg-[#EEEEEE] dark:hover:bg-[#3A4750] transition-colors"
                      >
                        {s.label}
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/careers"
            className="px-4 py-2 text-sm text-[#3A4750] dark:text-[#B0BFC8] hover:text-[#303841] dark:hover:text-white transition-colors"
          >
            Careers
          </Link>
          <Link
            href="/resources"
            className="px-4 py-2 text-sm text-[#3A4750] dark:text-[#B0BFC8] hover:text-[#303841] dark:hover:text-white transition-colors"
          >
            Resources
          </Link>
        </div>

        {/* Right side: theme toggle + CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/contact"
            className="px-4 py-2 text-sm text-[#3A4750] dark:text-[#B0BFC8] hover:text-[#303841] dark:hover:text-white transition-colors"
          >
            Contact Us
          </Link>

          {/* Theme toggle */}
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="p-2 rounded-lg border border-[#e4e4e7] dark:border-[#3A4750] text-[#3A4750] dark:text-[#8EA0AA]
                       hover:border-[#f5c518]/50
                       hover:text-[#f5c518]
                       transition-all duration-200"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
                transition={{ duration: 0.18 }}
                className="inline-flex"
              >
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </motion.span>
            </AnimatePresence>
          </button>

          <Link
            href="/contact#demo"
            className="px-5 py-2 bg-[#f5c518] text-black text-sm font-semibold rounded-md hover:bg-[#e0b010] transition-colors"
          >
            Book a Demo
          </Link>
        </div>

        {/* Mobile: theme toggle + hamburger */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="p-2 rounded-lg border border-[#e4e4e7] dark:border-[#3A4750] text-[#3A4750] dark:text-[#8EA0AA] hover:text-[#f5c518] transition-colors"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
                transition={{ duration: 0.18 }}
                className="inline-flex"
              >
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </motion.span>
            </AnimatePresence>
          </button>

          <button
            className="text-[#303841] dark:text-white p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? "close" : "open"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="inline-flex"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden bg-white dark:bg-[#303841] border-t border-[#e4e4e7] dark:border-[#3A4750] overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              <Link
                href="/our-story"
                className="text-sm text-[#3A4750] dark:text-[#B0BFC8] hover:text-[#303841] dark:hover:text-white py-2.5 border-b border-[#f0f0f0] dark:border-[#111] transition-colors"
              >
                Our Story
              </Link>

              {/* Solutions group in mobile */}
              <div className="py-2.5 border-b border-[#f0f0f0] dark:border-[#111]">
                <div className="text-sm text-[#3A4750] dark:text-[#B0BFC8] mb-2">Solutions</div>
                <div className="flex flex-col gap-1 pl-3">
                  {solutions.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      className="text-xs text-[#3A4750] dark:text-[#7A8E98] hover:text-[#f5c518] py-1 transition-colors"
                      onClick={() => setMobileOpen(false)}
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              </div>

              <Link href="/careers" className="text-sm text-[#3A4750] dark:text-[#B0BFC8] hover:text-[#303841] dark:hover:text-white py-2.5 border-b border-[#f0f0f0] dark:border-[#111] transition-colors" onClick={() => setMobileOpen(false)}>Careers</Link>
              <Link href="/resources" className="text-sm text-[#3A4750] dark:text-[#B0BFC8] hover:text-[#303841] dark:hover:text-white py-2.5 border-b border-[#f0f0f0] dark:border-[#111] transition-colors" onClick={() => setMobileOpen(false)}>Resources</Link>
              <Link href="/contact" className="text-sm text-[#3A4750] dark:text-[#B0BFC8] hover:text-[#303841] dark:hover:text-white py-2.5 transition-colors" onClick={() => setMobileOpen(false)}>Contact</Link>
              <Link
                href="/contact#demo"
                className="mt-3 px-5 py-3 bg-[#f5c518] text-black text-sm font-semibold rounded-md text-center hover:bg-[#e0b010] transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                Book a Demo
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
