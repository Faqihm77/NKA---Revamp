import type { Metadata } from "next";
import BoardMembersHero from "@/components/sections/board-members/BoardMembersHero";
import BoardMembersContent from "@/components/sections/board-members/BoardMembersContent";
import { JsonLd, getBreadcrumbJsonLd } from "@/lib/structured-data";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nka-landing.vercel.app";

export const metadata: Metadata = {
  title: "Board Members — Leadership Team",
  description:
    "Meet the board of directors and commissioners of PT Nusa Karya Arindo. Decades of experience in mining, finance, and operations guiding NKA's vision.",
  alternates: { canonical: `${baseUrl}/board-members` },
};

export default function BoardMembersPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", url: baseUrl },
          { name: "Board Members", url: `${baseUrl}/board-members` },
        ])}
      />
      <main>
        <BoardMembersHero />
        <BoardMembersContent />
      </main>
    </>
  );
}
