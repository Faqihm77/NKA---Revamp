import type { Metadata } from "next";
import NewsPageHero from "@/components/sections/news/NewsPageHero";
import NewsListingSection from "@/components/sections/news/NewsListingSection";
import { JsonLd, getBreadcrumbJsonLd } from "@/lib/structured-data";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nka-landing.vercel.app";

export const metadata: Metadata = {
  title: "News & Insights — Latest Updates",
  description:
    "Stay updated with PT Nusa Karya Arindo's latest news, press releases, sustainability initiatives, community programs, and industry developments.",
  alternates: { canonical: `${baseUrl}/news` },
};

export default function NewsPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", url: baseUrl },
          { name: "News & Insights", url: `${baseUrl}/news` },
        ])}
      />
      <main>
        <NewsPageHero />
        <NewsListingSection />
      </main>
    </>
  );
}
