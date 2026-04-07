"use client";

import { useState } from "react";
import { LocaleContext, type Locale } from "@/lib/i18n";
import { CmsPageProvider } from "@/lib/cms-context";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import WhoWeAreSection from "@/components/sections/WhoWeAreSection";
import ProductSection from "@/components/sections/ProductSection";
import CompanyProfileSection from "@/components/sections/CompanyProfileSection";
import NewsSection from "@/components/sections/NewsSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  const [locale, setLocale] = useState<Locale>("en");

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      <CmsPageProvider slug="home">
        <SmoothScroll />
        <Navbar />
        <main>
          <HeroSection />
          <WhoWeAreSection />
          <ProductSection />
          <CompanyProfileSection />
          <NewsSection />
        </main>
        <Footer />
      </CmsPageProvider>
    </LocaleContext.Provider>
  );
}
