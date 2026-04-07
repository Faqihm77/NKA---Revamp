import type { Metadata } from "next";
import PartnershipHero from "@/components/sections/partnership/PartnershipHero";
import PartnershipContent from "@/components/sections/partnership/PartnershipContent";
import { JsonLd, getBreadcrumbJsonLd } from "@/lib/structured-data";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nka-landing.vercel.app";

export const metadata: Metadata = {
  title: "Partnership — Procurement & Vendor Opportunities",
  description:
    "Strategic procurement and vendor partnership opportunities with PT Nusa Karya Arindo. Explore tender listings and become a supplier for Indonesia's leading nickel mining operation.",
  alternates: { canonical: `${baseUrl}/partnership` },
};

export default function PartnershipPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", url: baseUrl },
          { name: "Partnership", url: `${baseUrl}/partnership` },
        ])}
      />
      <main>
        <PartnershipHero />
        <PartnershipContent />
      </main>
    </>
  );
}
