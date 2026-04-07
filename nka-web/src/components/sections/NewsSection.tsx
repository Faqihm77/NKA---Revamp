"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLocale, content } from "@/lib/i18n";
import { useCmsPage } from "@/lib/cms-context";
import { fetchNews, cmsImageUrl } from "@/lib/cms";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/animations";

export default function NewsSection() {
  const { locale } = useLocale();
  const t = content[locale].news;
  const cmsPage = useCmsPage();

  return (
    <section id="news" className="relative py-20 lg:py-28 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-9">
        {/* Header */}
        <ScrollReveal variants={fadeUp} className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 lg:mb-14 gap-4">
          <div>
            <h2 className="font-montserrat font-light text-[32px] md:text-[40px] lg:text-[50px] uppercase text-text-dark leading-[1]">
              {t.title}
            </h2>
            <p className="font-montserrat font-light text-[14px] lg:text-[16px] text-text-dark mt-2">
              {t.subtitle}
            </p>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-[14px] font-['Work_Sans',sans-serif] text-text-dark hover:opacity-70 transition-opacity group shrink-0"
          >
            {t.viewAll}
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

        {/* News Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
        >
          {t.items.map((item, index) => (
            <motion.article
              key={index}
              variants={staggerItem}
              className="group cursor-pointer"
            >
              {/* Image */}
              <div className="relative w-full h-[220px] lg:h-[282px] rounded-[14px] overflow-hidden mb-5">
                <Image
                  src="/images/news-image.webp"
                  alt={item.headline}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              {/* Date */}
              <p className="font-inter font-light text-[14px] lg:text-[16px] text-text-dark uppercase mb-3">
                {item.date}
              </p>

              {/* Headline */}
              <h3 className="font-inter font-normal text-[16px] lg:text-[20px] leading-[1.3] text-text-dark uppercase mb-4 group-hover:text-primary-dark transition-colors line-clamp-3">
                {item.headline}
              </h3>

              {/* Excerpt */}
              <p className="font-montserrat font-light text-[14px] lg:text-[16px] leading-[1.5] text-text-dark mb-4 line-clamp-5">
                {item.excerpt}
              </p>

              {/* Read More */}
              <a
                href="#"
                className="inline-flex items-center gap-2 text-[14px] font-['Work_Sans',sans-serif] text-text-dark hover:opacity-70 transition-opacity group/link"
              >
                {t.readMore}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="transform rotate-[-45deg] group-hover/link:translate-x-1 transition-transform"
                >
                  <path d="M5 12h14" />
                  <path d="M12 5l7 7-7 7" />
                </svg>
              </a>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
