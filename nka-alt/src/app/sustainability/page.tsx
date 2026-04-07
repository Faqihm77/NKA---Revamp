import SustainabilityHero from "@/components/sections/sustainability/SustainabilityHero";
import CommitmentSection from "@/components/sections/sustainability/CommitmentSection";
import ESGPillarsSection from "@/components/sections/sustainability/ESGPillarsSection";
import RehabilitationSection from "@/components/sections/sustainability/RehabilitationSection";
import CommunitySection from "@/components/sections/sustainability/CommunitySection";

export const metadata = {
  title: "Sustainability — NKA",
  description:
    "NKA's commitment to responsible mining, environmental stewardship, and community development in Indonesia.",
};

export default function SustainabilityPage() {
  return (
    <main>
      <SustainabilityHero />
      <CommitmentSection />
      <ESGPillarsSection />
      <RehabilitationSection />
      <CommunitySection />
    </main>
  );
}
