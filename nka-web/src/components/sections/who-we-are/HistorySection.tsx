"use client";

import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLocale, content } from "@/lib/i18n";
import { slideInLeft, slideInRight, fadeUp } from "@/lib/animations";
import { useCmsPage } from "@/lib/cms-context";
import { cmsImageUrl, isCmsImage } from "@/lib/cms";

export default function HistorySection() {
  const { locale } = useLocale();
  const t = content[locale].whoWeArePage;
  const cmsPage = useCmsPage();
  const contentBlock = cmsPage?.layout?.find((b: { blockType: string }) => b.blockType === "content");
  const historyImage = (contentBlock?.image && cmsImageUrl(contentBlock.image)) || "/images/who-we-are-history-img.webp";
  const historyTitle = contentBlock?.title || t.historyTitle;
  const historyDescription = contentBlock?.description || t.historyDescription;

  return (
    <section className="relative py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-9">
        <div className="flex flex-col md:flex-row items-center gap-8 lg:gap-16">
          {/* History Image */}
          <ScrollReveal variants={slideInLeft} className="shrink-0">
            <div className="relative w-[275px] h-[467px] rounded-[10px] overflow-hidden">
              <Image
                src={historyImage}
                alt="NKA History"
                fill
                className="object-cover"
                sizes="275px"
              />
            </div>
          </ScrollReveal>

          {/* Content */}
          <div className="flex-1 flex flex-col md:flex-row items-start gap-8 lg:gap-12">
            {/* Title */}
            <ScrollReveal variants={fadeUp} className="shrink-0">
              <h2 className="font-montserrat font-light text-[28px] md:text-[36px] lg:text-[48px] leading-[1.15] uppercase text-black whitespace-pre-line text-center md:text-left">
                {historyTitle}
              </h2>
            </ScrollReveal>

            {/* Description + Read More */}
            <ScrollReveal variants={slideInRight} className="flex-1">
              <p className="font-montserrat font-light text-[14px] md:text-[16px] lg:text-[18px] leading-[1.6] text-black mb-6">
                {historyDescription}
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-[14px] font-montserrat text-black hover:opacity-70 transition-opacity group"
              >
                {t.readMore}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="transform rotate-[-45deg] group-hover:translate-x-1 transition-transform"
                >
                  <path d="M5 12h14" />
                  <path d="M12 5l7 7-7 7" />
                </svg>
              </a>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
