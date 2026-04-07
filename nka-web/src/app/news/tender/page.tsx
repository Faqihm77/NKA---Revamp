"use client";

import { useState } from "react";
import { LocaleContext, type Locale } from "@/lib/i18n";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import TenderHero from "@/components/sections/tender/TenderHero";
import TenderContent from "@/components/sections/tender/TenderContent";
import Footer from "@/components/layout/Footer";

export default function TenderPage() {
  const [locale, setLocale] = useState<Locale>("en");

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      <SmoothScroll />
      <Navbar />
      <main>
        <TenderHero />
        <TenderContent />
      </main>
      <Footer />
    </LocaleContext.Provider>
  );
}
