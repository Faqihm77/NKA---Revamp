"use client";

import DOMPurify from "isomorphic-dompurify";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLocale, content } from "@/lib/i18n";
import { fadeUp } from "@/lib/animations";
import { useCmsPage } from "@/lib/cms-context";

export default function RecruitmentSection() {
  const { locale } = useLocale();
  const t = content[locale].careerPage;
  const cmsPage = useCmsPage();
  const recruitmentBlock = cmsPage?.layout?.find((b: { blockType: string }) => b.blockType === "recruitment");
  const sectionTitle = recruitmentBlock?.sectionTitle || t.recruitmentTitle;
  const paragraphs = recruitmentBlock?.paragraphs
    ? recruitmentBlock.paragraphs.map((p: { text: string }) => p.text)
    : t.recruitmentContent;

  return (
    <section className="relative py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-9">
        <ScrollReveal variants={fadeUp}>
          <h2 className="font-montserrat font-light text-[28px] md:text-[36px] lg:text-[40px] leading-[1.15] uppercase text-black mb-10 lg:mb-14">
            {sectionTitle}
          </h2>
        </ScrollReveal>

        <div className="max-w-[900px]">
          {paragraphs.map((paragraph: string, index: number) => (
            <ScrollReveal key={index} variants={fadeUp} delay={0.1 * (index + 1)}>
              <p
                className="font-inter text-[14px] md:text-[15px] leading-[1.8] text-text-dark mb-6 last:mb-0 [&_strong]:font-bold [&_strong]:underline"
                dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(paragraph) }}
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
