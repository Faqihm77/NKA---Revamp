import type { Metadata } from "next";
import BoardMembersHero from "@/components/sections/board-members/BoardMembersHero";
import BoardMembersContent from "@/components/sections/board-members/BoardMembersContent";

export const metadata: Metadata = {
  title: "Board Members — NKA",
  description:
    "Meet the leaders guiding NKA's vision. Our board of directors and commissioners bring decades of experience in mining, finance, and operations.",
};

export default function BoardMembersPage() {
  return (
    <main>
      <BoardMembersHero />
      <BoardMembersContent />
    </main>
  );
}
