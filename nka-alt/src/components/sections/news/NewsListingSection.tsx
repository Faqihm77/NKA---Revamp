"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeUp, stagger } from "@/lib/animations";

const articles = [
  {
    image: "/images/news-image.webp",
    date: "30 January 2026",
    category: "Sustainability",
    title:
      "Coral Transplantation — NKA Encourages Sustainable Marine Ecosystem Enrichment",
    excerpt:
      "PT NKA initiates a large-scale coral transplantation program to rehabilitate and enrich marine ecosystems surrounding its operational areas, demonstrating its commitment to environmental stewardship.",
    href: "/news/coral-transplantation",
  },
  {
    image: "/images/news-listing-img.webp",
    date: "12 January 2026",
    category: "Community",
    title:
      "Antam Group Conducts Disaster Relief Action for Flooding Victims",
    excerpt:
      "In response to severe flooding in Southeast Sulawesi, the Antam Group — including PT NKA — mobilized disaster relief teams to provide emergency aid, essential supplies, and medical assistance to affected communities.",
    href: "/news/disaster-relief",
  },
  {
    image: "/images/news-image.webp",
    date: "18 December 2025",
    category: "Awards",
    title:
      "PT Nusa Karya Arindo Wins Two National CSR Awards for Community Programs",
    excerpt:
      "PT NKA received national recognition for its outstanding community development programs, winning two prestigious CSR awards that highlight the company's dedication to social responsibility.",
    href: "/news/csr-awards",
  },
  {
    image: "/images/news-listing-img.webp",
    date: "05 December 2025",
    category: "Sustainability",
    title:
      "NKA Launches Reforestation Initiative Across 500 Hectares of Post-Mining Land",
    excerpt:
      "A comprehensive reforestation effort has been launched to restore biodiversity and soil health across post-mining areas, planting over 200,000 native seedlings in the first phase.",
    href: "/news/reforestation-initiative",
  },
  {
    image: "/images/news-image.webp",
    date: "22 November 2025",
    category: "Community",
    title:
      "NKA Partners with Local Schools to Fund STEM Education Programs",
    excerpt:
      "Investing in the future generation, PT NKA has partnered with 15 local schools to establish fully funded STEM labs and scholarship programs for students in mining-adjacent communities.",
    href: "/news/stem-education",
  },
  {
    image: "/images/news-listing-img.webp",
    date: "10 November 2025",
    category: "Awards",
    title:
      "PT NKA Recognized as Best Environmental Compliance Mining Company 2025",
    excerpt:
      "The Indonesian Ministry of Energy and Mineral Resources awarded PT NKA the top environmental compliance distinction for exemplary adherence to sustainable mining standards.",
    href: "/news/environmental-compliance",
  },
  {
    image: "/images/news-image.webp",
    date: "28 October 2025",
    category: "Sustainability",
    title:
      "Water Management Innovation Reduces Industrial Consumption by 30%",
    excerpt:
      "PT NKA's new closed-loop water management system has significantly reduced freshwater consumption at its primary processing facility, setting a new benchmark for water stewardship in the industry.",
    href: "/news/water-management",
  },
  {
    image: "/images/news-listing-img.webp",
    date: "15 October 2025",
    category: "Community",
    title:
      "Annual Health Screening Program Benefits Over 3,000 Local Residents",
    excerpt:
      "PT NKA's annual free health screening initiative provided medical check-ups, dental care, and health education to thousands of residents in surrounding villages.",
    href: "/news/health-screening",
  },
  {
    image: "/images/news-image.webp",
    date: "01 October 2025",
    category: "Awards",
    title:
      "NKA Receives PROPER Gold Rating for Environmental Management Excellence",
    excerpt:
      "For the third consecutive year, PT NKA has been awarded the prestigious PROPER Gold rating by the Ministry of Environment, recognizing its outstanding environmental management practices.",
    href: "/news/proper-gold",
  },
];

export default function NewsListingSection() {
  return (
    <section className="relative py-32 lg:py-44 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}
          className="mb-16 lg:mb-24"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
            <div className="hr-gold" />
            <span className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.3em] text-gold uppercase">
              All Articles
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="font-[family-name:var(--font-heading)] font-light text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.25] tracking-[-0.01em] text-navy"
          >
            Latest News
          </motion.h2>
        </motion.div>

        {/* News grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14"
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
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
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
              <h3 className="font-[family-name:var(--font-heading)] text-[17px] lg:text-[19px] font-medium leading-[1.45] text-navy group-hover:text-gold-dark transition-colors duration-300 line-clamp-3 mb-3">
                {article.title}
              </h3>

              {/* Excerpt */}
              <p className="font-[family-name:var(--font-body)] text-[13px] leading-[1.7] text-text-light line-clamp-3 mb-4">
                {article.excerpt}
              </p>

              {/* Read More */}
              <span className="inline-flex items-center gap-2 font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.15em] text-navy uppercase group-hover:text-gold transition-colors duration-300">
                Read More
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
