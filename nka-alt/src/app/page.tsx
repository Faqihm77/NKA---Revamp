import HeroSection from "@/components/sections/HeroSection";
import WhoWeAreSection from "@/components/sections/WhoWeAreSection";
import DataStatement from "@/components/sections/DataStatement";
import ProductSection from "@/components/sections/ProductSection";
import NewsSection from "@/components/sections/NewsSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <WhoWeAreSection />
      <DataStatement />
      <ProductSection />
      <NewsSection />
    </main>
  );
}
