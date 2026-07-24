import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CfoContent from "./CfoContent";

export const metadata: Metadata = {
  title: "Solutions for CFOs — Valerion Health",
  description:
    "Strengthen financial performance across the revenue cycle. Valerion Health helps Chief Financial Officers reduce revenue leakage, cut denials, improve cash flow, and gain financial visibility.",
};

export default function CfoPage() {
  return (
    <main className="bg-white dark:bg-[#303841]">
      <Navbar />
      <CfoContent />
      <Footer />
    </main>
  );
}
