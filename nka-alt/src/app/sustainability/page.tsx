import type { Metadata } from "next";
import SustainabilityHero from "@/components/sections/sustainability/SustainabilityHero";
import CommitmentSection from "@/components/sections/sustainability/CommitmentSection";
import ESGPillarsSection from "@/components/sections/sustainability/ESGPillarsSection";
import RehabilitationSection from "@/components/sections/sustainability/RehabilitationSection";
import CommunitySection from "@/components/sections/sustainability/CommunitySection";
import { JsonLd, getBreadcrumbJsonLd } from "@/lib/structured-data";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nka-landing.vercel.app";

export const metadata: Metadata = {
  title: "Sustainability — ESG & Environmental Commitment",
  description:
    "NKA has rehabilitated 500+ hectares, planted 50,000+ trees, and recycles 95% of water. Our ESG framework covers environmental protection, social empowerment, and transparent governance.",
  alternates: { canonical: `${baseUrl}/sustainability` },
};

export default function SustainabilityPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", url: baseUrl },
          { name: "Sustainability", url: `${baseUrl}/sustainability` },
        ])}
      />
      <main>
        <SustainabilityHero />
        <CommitmentSection />
        <ESGPillarsSection />
        <RehabilitationSection />
        <CommunitySection />
      </main>
    </>
  );
}
