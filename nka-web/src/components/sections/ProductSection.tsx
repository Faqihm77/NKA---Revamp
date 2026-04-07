"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLocale, content } from "@/lib/i18n";
import { useCmsPage, useCmsBlock } from "@/lib/cms-context";
import { cmsImageUrl, isCmsImage } from "@/lib/cms";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/animations";

const productImages = ["/images/product-nickel-1.webp", "/images/product-nickel-2.webp"];

export default function ProductSection() {
  const { locale } = useLocale();
  const t = content[locale].products;
  const cmsPage = useCmsPage();
  const cmsProducts = cmsPage?.layout?.find((b: any) => b.blockType === "products");
  const productTitle = cmsProducts?.sectionTitle || t.title;
  const titleLines = productTitle.split("\n");

  return (
    <section id="products" className="relative py-20 lg:py-28 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-9">
        {/* Title */}
        <ScrollReveal variants={fadeUp} className="text-center mb-12 lg:mb-16">
          <h2 className="font-montserrat font-light text-[32px] md:text-[40px] lg:text-[48px] leading-[1.15] uppercase text-black">
            {titleLines.map((line: string, i: number) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h2>
        </ScrollReveal>

        {/* Product Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
        >
          {t.items.map((item, index) => (
            <motion.div
              key={index}
              variants={staggerItem}
              className="group"
            >
              {/* Image */}
              <div className="relative w-[280px] lg:w-[360px] h-[220px] lg:h-[259px] mx-auto clip-product-blob overflow-hidden mb-6">
                <Image
                  src={productImages[index]}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Content */}
              <h3 className="font-montserrat font-light text-[24px] md:text-[32px] lg:text-[48px] uppercase text-black text-center mb-4">
                {item.name}
              </h3>
              <p className="font-montserrat font-light text-[14px] lg:text-[16px] leading-[1.6] text-text-dark mb-4">
                {item.description}
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-[14px] font-montserrat text-black hover:opacity-70 transition-opacity group/link"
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
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
