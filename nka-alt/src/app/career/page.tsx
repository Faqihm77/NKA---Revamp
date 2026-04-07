import type { Metadata } from "next";
import CareerHero from "@/components/sections/career/CareerHero";
import RecruitmentSection from "@/components/sections/career/RecruitmentSection";
import { JsonLd, getBreadcrumbJsonLd } from "@/lib/structured-data";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nka-landing.vercel.app";

export const metadata: Metadata = {
  title: "Career — Join Our Team",
  description:
    "Explore career opportunities at PT Nusa Karya Arindo. Join 2,000+ professionals in Indonesia's leading nickel mining company. Competitive benefits and growth opportunities.",
  alternates: { canonical: `${baseUrl}/career` },
};

export default function CareerPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", url: baseUrl },
          { name: "Career", url: `${baseUrl}/career` },
        ])}
      />
      <main>
        <CareerHero />
        <RecruitmentSection />
      </main>
    </>
  );
}
