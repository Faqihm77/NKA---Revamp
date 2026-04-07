"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeUp, stagger } from "@/lib/animations";

const articles = [
  {
    image: "/images/news-image.webp",
    date: "30 January 2026",
    category: "Sustainability",
    title: "Coral Transplantation — NKA Encourages Sustainable Marine Ecosystem Enrichment",
    href: "/news/coral-transplantation",
  },
  {
    image: "/images/news-listing-img.webp",
    date: "15 January 2026",
    category: "Community",
    title: "Antam Group Conducts Disaster Relief Action for Flooding Victims",
    href: "/news/disaster-relief",
  },
  {
    image: "/images/mining-area-bg.png",
    date: "02 January 2026",
    category: "Awards",
    title: "PT Nusa Karya Arindo Wins Two National CSR Awards for Community Programs",
    href: "/news/csr-awards",
  },
];

export default function NewsSection() {
  return (
    <section id="news" className="relative py-32 lg:py-44 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 lg:mb-24 gap-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
              <div className="hr-gold" />
              <span className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.3em] text-gold uppercase">
                Latest Updates
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="font-[family-name:var(--font-heading)] font-light text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.25] tracking-[-0.01em] text-navy"
            >
              News & Insights
            </motion.h2>
          </motion.div>

          <motion.a
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            href="/news"
            className="inline-flex items-center gap-3 border border-navy/15 px-7 py-3 font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.15em] text-navy uppercase hover:border-gold hover:text-gold transition-all duration-500 self-start lg:self-auto"
          >
            All News
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.a>
        </div>

        {/* News grid — editorial layout */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}
          className="grid grid-cols-1 lg:grid-cols-3 gap-x-8 gap-y-12"
        >
          {articles.map((article, index) => (
            <motion.a
              key={index}
              href={article.href}
              variants={fadeUp}
              className="group block"
            >
              {/* Image */}
              <div className="relative aspect-[3/2] mb-6 overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              {/* Meta */}
              <div className="flex items-center gap-3 mb-4">
                <span className="font-[family-name:var(--font-body)] text-[10px] font-medium tracking-[0.2em] text-gold uppercase">
                  {article.category}
                </span>
                <span className="w-1 h-1 rounded-full bg-text-light" />
                <span className="font-[family-name:var(--font-body)] text-[12px] text-text-light">
                  {article.date}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-[family-name:var(--font-heading)] text-[17px] lg:text-[19px] font-medium leading-[1.45] text-navy group-hover:text-gold-dark transition-colors duration-300 line-clamp-3">
                {article.title}
              </h3>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
