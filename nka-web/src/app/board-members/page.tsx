"use client";

import { useState } from "react";
import { LocaleContext, type Locale } from "@/lib/i18n";
import { CmsPageProvider } from "@/lib/cms-context";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import BoardMembersHero from "@/components/sections/board-members/BoardMembersHero";
import BoardMembersContent from "@/components/sections/board-members/BoardMembersContent";
import Footer from "@/components/layout/Footer";

export default function BoardMembersPage() {
  const [locale, setLocale] = useState<Locale>("en");

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      <CmsPageProvider slug="board-members">
        <SmoothScroll />
        <Navbar />
        <main>
          <BoardMembersHero />
          <BoardMembersContent />
        </main>
        <Footer />
      </CmsPageProvider>
    </LocaleContext.Provider>
  );
}
