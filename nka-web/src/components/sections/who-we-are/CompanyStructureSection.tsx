"use client";

import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLocale, content } from "@/lib/i18n";
import { fadeUp } from "@/lib/animations";
import { useCmsPage } from "@/lib/cms-context";
import { cmsImageUrl, isCmsImage } from "@/lib/cms";

export default function CompanyStructureSection() {
  const { locale } = useLocale();
  const t = content[locale].whoWeArePage;
  const cmsPage = useCmsPage();
  const structureBlock = cmsPage?.layout?.find((b: { blockType: string }) => b.blockType === "company-structure");
  const structureImage = (structureBlock?.image && cmsImageUrl(structureBlock.image)) || "/images/company-structure-img.png";
  const structureTitle = structureBlock?.title || t.companyStructureTitle;

  return (
    <section className="relative py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-9">
        {/* Heading */}
        <ScrollReveal variants={fadeUp} className="mb-10">
          <h2 className="font-montserrat font-light text-[28px] md:text-[36px] lg:text-[48px] leading-[1.15] uppercase text-black whitespace-pre-line">
            {structureTitle}
          </h2>
        </ScrollReveal>

        {/* Tabs */}
        <ScrollReveal variants={fadeUp} delay={0.1} className="mb-10">
          <div className="flex flex-wrap gap-3">
            {t.structureTabs.map((tab, i) => (
              <button
                key={i}
                className={`px-6 py-2.5 rounded-full font-montserrat text-[13px] md:text-[14px] tracking-wide transition-colors ${
                  i === 0
                    ? "bg-primary-dark text-white"
                    : "bg-transparent border border-black/20 text-text-dark hover:bg-black/5"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Org chart image */}
        <ScrollReveal variants={fadeUp} delay={0.2}>
          <div className="relative w-full aspect-[16/9] max-h-[600px]">
            <Image
              src={structureImage}
              alt="Company Organization Structure"
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 1440px"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
