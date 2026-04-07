"use client";

import { motion } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLocale, content } from "@/lib/i18n";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/animations";
import { useCmsPage } from "@/lib/cms-context";
import { cmsImageUrl, isCmsImage } from "@/lib/cms";

export default function VisionMissionSection() {
  const { locale } = useLocale();
  const t = content[locale].whoWeArePage;
  const cmsPage = useCmsPage();
  const vmBlock = cmsPage?.layout?.find((b: { blockType: string }) => b.blockType === "vision-mission");
  const visionBgImage = (vmBlock?.visionImage && cmsImageUrl(vmBlock.visionImage)) || "/images/vision-bg.webp";
  const missionBgImage = (vmBlock?.missionImage && cmsImageUrl(vmBlock.missionImage)) || "/images/mission-bg.webp";
  const visionMissionTitle = vmBlock?.sectionTitle || t.visionMissionTitle;
  const visionTitle = vmBlock?.visionTitle || t.visionTitle;
  const visionIntro = vmBlock?.visionIntro || t.visionIntro;
  const visionPoints = vmBlock?.visionPoints || t.visionPoints;
  const missionTitle = vmBlock?.missionTitle || t.missionTitle;
  const missionPoints = vmBlock?.missionPoints || t.missionPoints;

  return (
    <section className="relative overflow-hidden">
      {/* Section heading */}
      <div className="bg-white py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-9">
          <ScrollReveal variants={fadeUp}>
            <h2 className="font-montserrat font-light text-[28px] md:text-[36px] lg:text-[48px] leading-[1.15] uppercase text-black text-center">
              {visionMissionTitle}
            </h2>
          </ScrollReveal>
        </div>
      </div>

      {/* Two panels */}
      <div className="flex flex-col md:flex-row w-full">
        {/* Vision Panel */}
        <div className="relative flex-1 min-h-[600px] md:min-h-[700px]">
          {/* Background image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${visionBgImage}')` }}
          />
          {/* Overlay */}
          <div
            className="absolute inset-0"
            style={{ backgroundColor: "rgba(39,43,66,0.67)" }}
          />
          {/* Content */}
          <div className="relative z-10 flex flex-col justify-center h-full p-8 md:p-12 lg:p-16">
            <ScrollReveal variants={fadeUp}>
              <h3 className="font-montserrat font-light text-[28px] md:text-[36px] lg:text-[48px] leading-[1.15] uppercase text-white whitespace-pre-line mb-6">
                {visionTitle}
              </h3>
            </ScrollReveal>
            <ScrollReveal variants={fadeUp} delay={0.1}>
              <p className="font-montserrat font-medium text-[16px] md:text-[18px] lg:text-[20px] leading-[1.6] text-white mb-8">
                {visionIntro}
              </p>
            </ScrollReveal>
            <motion.ul
              className="space-y-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={staggerContainer}
            >
              {visionPoints.map((point: string, i: number) => (
                <motion.li
                  key={i}
                  variants={staggerItem}
                  className="flex items-start gap-3"
                >
                  <span className="mt-2 w-2 h-2 rounded-full bg-white shrink-0" />
                  <span className="font-inter text-[14px] md:text-[16px] leading-[1.6] text-white/90">
                    {point}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>

        {/* Mission Panel */}
        <div className="relative flex-1 min-h-[600px] md:min-h-[700px]">
          {/* Background image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${missionBgImage}')` }}
          />
          {/* Overlay */}
          <div
            className="absolute inset-0"
            style={{ backgroundColor: "rgba(0,88,81,0.71)" }}
          />
          {/* Content */}
          <div className="relative z-10 flex flex-col justify-center h-full p-8 md:p-12 lg:p-16">
            <ScrollReveal variants={fadeUp}>
              <h3 className="font-montserrat font-light text-[28px] md:text-[36px] lg:text-[48px] leading-[1.15] uppercase text-white whitespace-pre-line mb-8">
                {missionTitle}
              </h3>
            </ScrollReveal>
            <motion.ul
              className="space-y-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={staggerContainer}
            >
              {missionPoints.map((point: string, i: number) => (
                <motion.li
                  key={i}
                  variants={staggerItem}
                  className="flex items-start gap-3"
                >
                  <span className="mt-2 w-2 h-2 rounded-full bg-white shrink-0" />
                  <span className="font-inter text-[14px] md:text-[16px] leading-[1.6] text-white/90">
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
