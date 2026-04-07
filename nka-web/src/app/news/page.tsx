"use client";

import { useState } from "react";
import { LocaleContext, type Locale } from "@/lib/i18n";
import { CmsPageProvider } from "@/lib/cms-context";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import NewsPageHero from "@/components/sections/news/NewsPageHero";
import NewsListingSection from "@/components/sections/news/NewsListingSection";
import Footer from "@/components/layout/Footer";

export default function NewsPage() {
  const [locale, setLocale] = useState<Locale>("en");

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      <CmsPageProvider slug="news">
        <SmoothScroll />
        <Navbar />
        <main>
          <NewsPageHero />
          <NewsListingSection />
        </main>
        <Footer />
      </CmsPageProvider>
    </LocaleContext.Provider>
  );
}
