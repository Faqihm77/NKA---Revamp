"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLocale, content } from "@/lib/i18n";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/animations";
import { useCmsPage } from "@/lib/cms-context";
import { cmsImageUrl, isCmsImage } from "@/lib/cms";

export default function MiningDetailsSection() {
  const { locale } = useLocale();
  const t = content[locale].businessPage;
  const cmsPage = useCmsPage();
  const opBlock = cmsPage?.layout?.find((b: { blockType: string }) => b.blockType === "operation-area");
  const bgImage = (opBlock?.backgroundImage && cmsImageUrl(opBlock.backgroundImage)) || "/images/mining-area-bg.png";
  const concessionTitle = opBlock?.concessionTitle || t.concessionTitle;
  const concessionDescription = opBlock?.concessionDescription || t.concessionDescription;
  const concessionNote = opBlock?.concessionNote || t.concessionNote;
  const operationAreas = opBlock?.operationAreas || t.operationAreas;
  const miningTitle = opBlock?.miningTitle || t.miningTitle;
  const miningPoints = opBlock?.miningPoints || t.miningPoints;

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src={bgImage}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-9">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left column */}
          <div>
            <ScrollReveal variants={fadeUp}>
              <h3 className="font-montserrat font-light text-[28px] md:text-[36px] lg:text-[40px] leading-[1.15] uppercase text-white whitespace-pre-line mb-8">
                {concessionTitle}
              </h3>
            </ScrollReveal>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              {concessionDescription.split("\n").map((line: string, i: number) => (
                <motion.p
                  key={i}
                  variants={staggerItem}
                  className="font-inter text-[14px] md:text-[15px] leading-[1.8] text-white/90"
                >
                  {line}
                </motion.p>
              ))}
            </motion.div>

            <ScrollReveal variants={fadeUp} delay={0.3}>
              <p className="font-inter text-[13px] md:text-[14px] leading-[1.8] text-white/70 italic mt-6">
                {concessionNote}
              </p>
            </ScrollReveal>

            {/* Operation areas */}
            <ScrollReveal variants={fadeUp} delay={0.4}>
              <div className="mt-12">
                {operationAreas.split("\n").map((line: string, i: number) => (
                  <p
                    key={i}
                    className="font-inter text-[14px] md:text-[15px] leading-[1.8] text-white/90"
                  >
                    {line}
                  </p>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Right column */}
          <div>
            <ScrollReveal variants={fadeUp}>
              <h3 className="font-montserrat font-light text-[28px] md:text-[36px] lg:text-[40px] leading-[1.15] uppercase text-white whitespace-pre-line mb-8">
                {miningTitle}
              </h3>
            </ScrollReveal>

            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="space-y-4"
            >
              {miningPoints.map((point: string, i: number) => (
                <motion.li
                  key={i}
                  variants={staggerItem}
                  className="flex items-start gap-3"
                >
                  <span className="mt-2 w-2 h-2 rounded-full bg-white/60 shrink-0" />
                  <span className="font-inter text-[14px] md:text-[15px] leading-[1.8] text-white/90">
                    {point}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>
      </div>
    </section>
  );
}
