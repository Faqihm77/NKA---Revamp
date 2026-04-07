"use client";

import { useState } from "react";
import { LocaleContext, type Locale } from "@/lib/i18n";
import { CmsPageProvider } from "@/lib/cms-context";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import BusinessHero from "@/components/sections/business/BusinessHero";
import OurBusinessSection from "@/components/sections/business/OurBusinessSection";
import OperationAreaSection from "@/components/sections/business/OperationAreaSection";
import MiningDetailsSection from "@/components/sections/business/MiningDetailsSection";
import Footer from "@/components/layout/Footer";

export default function BusinessPage() {
  const [locale, setLocale] = useState<Locale>("en");

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      <CmsPageProvider slug="business">
        <SmoothScroll />
        <Navbar />
        <main>
          <BusinessHero />
          <OurBusinessSection />
          <OperationAreaSection />
          <MiningDetailsSection />
        </main>
        <Footer />
      </CmsPageProvider>
    </LocaleContext.Provider>
  );
}
