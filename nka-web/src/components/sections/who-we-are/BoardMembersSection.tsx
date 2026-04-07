"use client";

import { motion } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLocale, content } from "@/lib/i18n";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/animations";
import { useCmsPage } from "@/lib/cms-context";
import { cmsImageUrl, isCmsImage } from "@/lib/cms";

export default function BoardMembersSection() {
  const { locale } = useLocale();
  const t = content[locale].whoWeArePage;
  const cmsPage = useCmsPage();
  const boardBlock = cmsPage?.layout?.find((b: { blockType: string }) => b.blockType === "board-members");
  const bgImage = (boardBlock?.backgroundImage && cmsImageUrl(boardBlock.backgroundImage)) || "/images/board-members-bg.webp";
  const boardTitle = boardBlock?.title || t.boardTitle;

  return (
    <section className="relative min-h-[500px] md:min-h-[600px] overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${bgImage}')` }}
      />
      {/* Gradient overlay from bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full min-h-[500px] md:min-h-[600px] py-20">
        <ScrollReveal variants={fadeUp}>
          <h2 className="font-montserrat font-light text-[28px] md:text-[36px] lg:text-[48px] leading-[1.15] uppercase text-white whitespace-pre-line text-center mb-12">
            {boardTitle}
          </h2>
        </ScrollReveal>

        <motion.div
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
        >
          <motion.a
            href="#"
            variants={staggerItem}
            className="inline-flex items-center justify-center px-8 py-3 rounded-full border border-white text-white font-montserrat text-[14px] md:text-[16px] tracking-wide hover:bg-white/10 transition-colors min-w-[180px]"
          >
            {t.boardDirectors}
          </motion.a>
          <motion.a
            href="#"
            variants={staggerItem}
            className="inline-flex items-center justify-center px-8 py-3 rounded-full border border-white text-white font-montserrat text-[14px] md:text-[16px] tracking-wide hover:bg-white/10 transition-colors min-w-[180px]"
          >
            {t.boardCommissioner}
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
