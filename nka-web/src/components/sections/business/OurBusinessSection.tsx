"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLocale, content } from "@/lib/i18n";
import { fadeUp } from "@/lib/animations";
import { useCmsPage } from "@/lib/cms-context";

export default function OurBusinessSection() {
  const { locale } = useLocale();
  const t = content[locale].businessPage;
  const cmsPage = useCmsPage();
  const contentBlock = cmsPage?.layout?.find((b: { blockType: string }) => b.blockType === "content");
  const sectionTitle = contentBlock?.sectionTitle || t.sectionTitle;
  const description1 = contentBlock?.description1 || t.description1;
  const description2 = contentBlock?.description2 || t.description2;

  return (
    <section className="relative py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-9">
        <ScrollReveal variants={fadeUp}>
          <h2 className="font-montserrat font-light text-[28px] md:text-[36px] lg:text-[40px] leading-[1.15] uppercase text-black mb-10 lg:mb-14">
            {sectionTitle}
          </h2>
        </ScrollReveal>

        <div className="max-w-[900px]">
          <ScrollReveal variants={fadeUp} delay={0.1}>
            <p className="font-inter text-[14px] md:text-[15px] leading-[1.8] text-text-dark mb-6">
              {description1}
            </p>
          </ScrollReveal>

          <ScrollReveal variants={fadeUp} delay={0.2}>
            <p className="font-inter text-[14px] md:text-[15px] leading-[1.8] text-text-dark">
              {description2}
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
