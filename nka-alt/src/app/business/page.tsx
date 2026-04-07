import type { Metadata } from "next";
import BusinessHero from "@/components/sections/business/BusinessHero";
import OurBusinessSection from "@/components/sections/business/OurBusinessSection";
import OperationAreaSection from "@/components/sections/business/OperationAreaSection";
import MiningDetailsSection from "@/components/sections/business/MiningDetailsSection";
import { JsonLd, getBreadcrumbJsonLd } from "@/lib/structured-data";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nka-landing.vercel.app";

export const metadata: Metadata = {
  title: "Our Business — Nickel Mining Operations",
  description:
    "NKA produces high-quality nickel ore with 1.8%+ Ni content through open-pit mining in Halmahera Timur. Efficient, safe, and environmentally responsible operations.",
  alternates: { canonical: `${baseUrl}/business` },
};

export default function BusinessPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", url: baseUrl },
          { name: "Our Business", url: `${baseUrl}/business` },
        ])}
      />
      <main>
        <BusinessHero />
        <OurBusinessSection />
        <OperationAreaSection />
        <MiningDetailsSection />
      </main>
    </>
  );
}
