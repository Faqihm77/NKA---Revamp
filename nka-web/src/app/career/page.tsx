"use client";

import { useState } from "react";
import { LocaleContext, type Locale } from "@/lib/i18n";
import { CmsPageProvider } from "@/lib/cms-context";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import CareerHero from "@/components/sections/career/CareerHero";
import RecruitmentSection from "@/components/sections/career/RecruitmentSection";
import JobListSection from "@/components/sections/career/JobListSection";
import Footer from "@/components/layout/Footer";

export default function CareerPage() {
  const [locale, setLocale] = useState<Locale>("en");

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      <CmsPageProvider slug="career">
        <SmoothScroll />
        <Navbar />
        <main>
          <CareerHero />
          <RecruitmentSection />
          <JobListSection />
        </main>
        <Footer />
      </CmsPageProvider>
    </LocaleContext.Provider>
  );
}
