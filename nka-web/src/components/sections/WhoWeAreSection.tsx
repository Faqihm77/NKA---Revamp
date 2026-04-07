"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLocale, content } from "@/lib/i18n";
import { useCmsPage, useCmsBlock } from "@/lib/cms-context";
import { cmsImageUrl, isCmsImage } from "@/lib/cms";
import { slideInLeft, slideInRight, fadeUp } from "@/lib/animations";

export default function WhoWeAreSection() {
  const { locale } = useLocale();
  const t = content[locale].whoWeAre;
  const cmsBlock = useCmsBlock("content");
  const whoWeAreImage = (cmsBlock?.image && cmsImageUrl(cmsBlock.image)) || "/images/who-we-are-shape.webp";

  return (
    <section
      id="who-we-are"
      className="relative py-20 lg:py-28 bg-white overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-9">
        <div className="flex flex-col md:flex-row items-center gap-8 lg:gap-12">
          {/* Shape Image */}
          <ScrollReveal variants={slideInLeft} className="w-full md:w-[338px] shrink-0">
            <div className="relative w-full h-[280px] md:h-[349px] clip-who-we-are overflow-hidden rounded-lg">
              <Image
                src={whoWeAreImage}
                alt="NKA Mining Operations"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 338px"
              />
            </div>
          </ScrollReveal>

          {/* Title */}
          <ScrollReveal variants={fadeUp} className="shrink-0">
            <h2 className="font-montserrat font-light text-[28px] md:text-[36px] lg:text-[48px] leading-[1.15] uppercase text-black whitespace-pre-line text-center md:text-left">
              {cmsBlock?.sectionTitle || t.title}
            </h2>
          </ScrollReveal>

          {/* Content */}
          <ScrollReveal variants={slideInRight} className="flex-1">
            <p className="font-montserrat font-light text-[14px] md:text-[16px] lg:text-[18px] leading-[1.6] text-black mb-6">
              {t.description}
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-[14px] font-montserrat text-black hover:opacity-70 transition-opacity group"
            >
              {cmsBlock?.ctaLabel || t.readMore}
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
    </section>
  );
}
