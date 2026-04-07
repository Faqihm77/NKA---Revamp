import BusinessHero from "@/components/sections/business/BusinessHero";
import OurBusinessSection from "@/components/sections/business/OurBusinessSection";
import OperationAreaSection from "@/components/sections/business/OperationAreaSection";
import MiningDetailsSection from "@/components/sections/business/MiningDetailsSection";

export const metadata = {
  title: "Our Business — NKA",
  description:
    "Nickel mining operations with efficient, safe, and environmentally friendly practices. PT Nusa Karya Arindo.",
};

export default function BusinessPage() {
  return (
    <main>
      <BusinessHero />
      <OurBusinessSection />
      <OperationAreaSection />
      <MiningDetailsSection />
    </main>
  );
}
