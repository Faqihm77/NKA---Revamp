import HeroSection from "@/components/sections/HeroSection";
import WhoWeAreSection from "@/components/sections/WhoWeAreSection";
import DataStatement from "@/components/sections/DataStatement";
import ProductSection from "@/components/sections/ProductSection";
import NewsSection from "@/components/sections/NewsSection";
import { JsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/structured-data";

export default function Home() {
  return (
    <>
      <JsonLd data={organizationJsonLd} />
      <JsonLd data={websiteJsonLd} />
      <main>
        <HeroSection />
        <WhoWeAreSection />
        <DataStatement />
        <ProductSection />
        <NewsSection />
      </main>
    </>
  );
}
