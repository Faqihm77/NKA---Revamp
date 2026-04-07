"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLocale, content } from "@/lib/i18n";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/animations";
import { useCmsPage } from "@/lib/cms-context";
import { cmsImageUrl, isCmsImage } from "@/lib/cms";

export default function BoardMembersContent() {
  const { locale } = useLocale();
  const t = content[locale].boardMembersPage;
  const cmsPage = useCmsPage();
  // CMS board members can override i18n member photos if available
  const cmsDirectors = cmsPage?.layout?.find((b: { blockType: string }) => b.blockType === "directors")?.members;
  const cmsCommissioners = cmsPage?.layout?.find((b: { blockType: string }) => b.blockType === "commissioners")?.members;
  const [activeTab, setActiveTab] = useState<"directors" | "commissioner">("directors");

  return (
    <section className="relative py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-9">
        {/* Tab buttons */}
        <ScrollReveal variants={fadeUp}>
          <div className="flex items-center gap-4 mb-14 lg:mb-20">
            <button
              onClick={() => setActiveTab("directors")}
              className={`font-montserrat text-[14px] md:text-[16px] px-8 py-3 rounded-[25px] transition-colors ${
                activeTab === "directors"
                  ? "bg-[#659998] text-white"
                  : "bg-transparent text-black border border-black/20 hover:bg-black/5"
              }`}
            >
              {t.directorsTab}
            </button>
            <button
              onClick={() => setActiveTab("commissioner")}
              className={`font-montserrat text-[14px] md:text-[16px] px-8 py-3 rounded-[25px] transition-colors ${
                activeTab === "commissioner"
                  ? "bg-[#659998] text-white"
                  : "bg-transparent text-black border border-black/20 hover:bg-black/5"
              }`}
            >
              {t.commissionerTab}
            </button>
          </div>
        </ScrollReveal>

        {/* Directors view */}
        {activeTab === "directors" && (
          <div>
            <ScrollReveal variants={fadeUp}>
              <h2 className="font-montserrat font-light text-[28px] md:text-[36px] lg:text-[48px] leading-[1.15] uppercase text-black whitespace-pre-line mb-12 lg:mb-16">
                {t.directorsTitle}
              </h2>
            </ScrollReveal>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={staggerContainer}
            >
              {t.directors.map((director, index) => {
                const cmsDir = cmsDirectors?.[index];
                const dirImage = (cmsDir?.image && cmsImageUrl(cmsDir.image)) || director.image;
                return (
                <motion.div key={index} variants={staggerItem} className="group">
                  <div className="relative w-full overflow-hidden mb-5">
                    {/* Photo container */}
                    <div className="relative w-[274px] h-[289px] mx-auto md:mx-0">
                      <Image
                        src={dirImage}
                        alt={director.name}
                        width={274}
                        height={289}
                        className="object-cover w-full h-full"
                      />
                      {/* Color bars on right side */}
                      <div className="absolute top-0 right-0 w-[8px] h-1/2 bg-[#005851]/[0.57]" />
                      <div className="absolute bottom-0 right-0 w-[8px] h-1/2 bg-[#ed1d24]/[0.57]" />
                    </div>
                  </div>
                  <div className="text-center md:text-left">
                    <h3 className="font-montserrat font-bold text-[16px] md:text-[18px] text-black mb-1">
                      {director.name}
                    </h3>
                    <p className="font-inter text-[13px] md:text-[14px] text-text-dark">
                      {director.title}
                    </p>
                  </div>
                </motion.div>
                );
              })}
            </motion.div>
          </div>
        )}

        {/* Commissioner view */}
        {activeTab === "commissioner" && (
          <div>
            <ScrollReveal variants={fadeUp}>
              <h2 className="font-montserrat font-light text-[28px] md:text-[36px] lg:text-[48px] leading-[1.15] uppercase text-black whitespace-pre-line mb-12 lg:mb-16">
                {t.commissionerTitle}
              </h2>
            </ScrollReveal>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={staggerContainer}
            >
              {t.commissioners.map((commissioner, index) => {
                const cmsCom = cmsCommissioners?.[index];
                const comImage = (cmsCom?.image && cmsImageUrl(cmsCom.image)) || commissioner.image;
                return (
                <motion.div
                  key={index}
                  variants={staggerItem}
                  className="flex flex-col md:flex-row items-center md:items-start gap-6 lg:gap-10"
                >
                  {/* Photo container */}
                  <div className="relative w-[274px] h-[289px] flex-shrink-0 overflow-hidden">
                    <Image
                      src={comImage}
                      alt={commissioner.name}
                      width={274}
                      height={289}
                      className="object-cover w-full h-full"
                    />
                    {/* Color bars on right side */}
                    <div className="absolute top-0 right-0 w-[8px] h-1/2 bg-[#005851]/[0.57]" />
                    <div className="absolute bottom-0 right-0 w-[8px] h-1/2 bg-[#ed1d24]/[0.57]" />
                  </div>
                  {/* Name and title to the right */}
                  <div className="flex flex-col justify-center text-center md:text-left pt-0 md:pt-6">
                    <h3 className="font-montserrat font-bold text-[16px] md:text-[18px] text-black mb-1">
                      {commissioner.name}
                    </h3>
                    <p className="font-inter text-[13px] md:text-[14px] text-text-dark">
                      {commissioner.title}
                    </p>
                  </div>
                </motion.div>
                );
              })}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
