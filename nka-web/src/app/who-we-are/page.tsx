"use client";

import { useState } from "react";
import { LocaleContext, type Locale } from "@/lib/i18n";
import { CmsPageProvider } from "@/lib/cms-context";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import WhoWeAreHero from "@/components/sections/who-we-are/WhoWeAreHero";
import HistorySection from "@/components/sections/who-we-are/HistorySection";
import VisionMissionSection from "@/components/sections/who-we-are/VisionMissionSection";
import BoardMembersSection from "@/components/sections/who-we-are/BoardMembersSection";
import CompanyStructureSection from "@/components/sections/who-we-are/CompanyStructureSection";
import Footer from "@/components/layout/Footer";

export default function WhoWeAre() {
  const [locale, setLocale] = useState<Locale>("en");

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      <CmsPageProvider slug="who-we-are">
        <SmoothScroll />
        <Navbar />
        <main>
          <WhoWeAreHero />
          <HistorySection />
          <VisionMissionSection />
          <BoardMembersSection />
          <CompanyStructureSection />
        </main>
        <Footer />
      </CmsPageProvider>
    </LocaleContext.Provider>
  );
}
