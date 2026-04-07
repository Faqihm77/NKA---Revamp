"use client";

import { useState } from "react";
import { LocaleContext, type Locale } from "@/lib/i18n";
import { CmsPageProvider } from "@/lib/cms-context";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import PartnershipHero from "@/components/sections/partnership/PartnershipHero";
import PartnershipContent from "@/components/sections/partnership/PartnershipContent";
import Footer from "@/components/layout/Footer";

export default function PartnershipPage() {
  const [locale, setLocale] = useState<Locale>("en");

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      <CmsPageProvider slug="partnership">
        <SmoothScroll />
        <Navbar />
        <main>
          <PartnershipHero />
          <PartnershipContent />
        </main>
        <Footer />
      </CmsPageProvider>
    </LocaleContext.Provider>
  );
}
