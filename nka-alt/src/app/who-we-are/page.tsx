import type { Metadata } from "next";
import WhoWeAreHero from "@/components/sections/who-we-are/WhoWeAreHero";
import HistorySection from "@/components/sections/who-we-are/HistorySection";
import VisionMissionSection from "@/components/sections/who-we-are/VisionMissionSection";
import BoardMembersPreview from "@/components/sections/who-we-are/BoardMembersPreview";
import CompanyStructureSection from "@/components/sections/who-we-are/CompanyStructureSection";
import { JsonLd, getBreadcrumbJsonLd } from "@/lib/structured-data";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nka-landing.vercel.app";

export const metadata: Metadata = {
  title: "Who We Are — About PT Nusa Karya Arindo",
  description:
    "PT Nusa Karya Arindo (NKA) is a subsidiary of PT ANTAM Tbk, pioneering sustainable nickel mining in Indonesia since 2012. Operating 15,000+ hectares in Halmahera Timur with 2,000+ employees.",
  alternates: { canonical: `${baseUrl}/who-we-are` },
};

export default function WhoWeArePage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", url: baseUrl },
          { name: "Who We Are", url: `${baseUrl}/who-we-are` },
        ])}
      />
      <main>
        <WhoWeAreHero />
        <HistorySection />
        <VisionMissionSection />
        <BoardMembersPreview />
        <CompanyStructureSection />
      </main>
    </>
  );
}
