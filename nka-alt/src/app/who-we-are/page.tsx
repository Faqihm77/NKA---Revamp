import type { Metadata } from "next";
import WhoWeAreHero from "@/components/sections/who-we-are/WhoWeAreHero";
import HistorySection from "@/components/sections/who-we-are/HistorySection";
import VisionMissionSection from "@/components/sections/who-we-are/VisionMissionSection";
import BoardMembersPreview from "@/components/sections/who-we-are/BoardMembersPreview";
import CompanyStructureSection from "@/components/sections/who-we-are/CompanyStructureSection";

export const metadata: Metadata = {
  title: "Who We Are — NKA",
  description:
    "Discover the journey, vision, mission, and leadership behind PT Nusa Karya Arindo, a subsidiary of PT ANTAM Tbk pioneering sustainable nickel mining in Indonesia.",
};

export default function WhoWeArePage() {
  return (
    <main>
      <WhoWeAreHero />
      <HistorySection />
      <VisionMissionSection />
      <BoardMembersPreview />
      <CompanyStructureSection />
    </main>
  );
}
