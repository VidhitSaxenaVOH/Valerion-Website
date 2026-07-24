import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EdmContent from "./EdmContent";
import { HERO_IMAGE } from "./config";

export const metadata: Metadata = {
  title: "Electronic Data Management (EDM) — Valerion Health",
  description:
    "Transform healthcare documents into organized, accessible, and actionable information. Valerion Health's EDM solutions securely capture, organize, manage, and retrieve clinical, financial, and administrative documents.",
};

export default function EdmPage() {
  return (
    <main className="bg-white dark:bg-[#303841]">
      <Navbar onDark={Boolean(HERO_IMAGE)} />
      <EdmContent />
      <Footer />
    </main>
  );
}
