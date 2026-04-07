"use client";

import { motion } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLocale, content } from "@/lib/i18n";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/animations";
import { useCmsPage } from "@/lib/cms-context";

export default function TenderContent() {
  const { locale } = useLocale();
  const t = content[locale].tenderPage;
  const cmsPage = useCmsPage();
  // Minimal CMS override for now - tenders come from separate collection
  const mainTitle = cmsPage?.mainTitle || t.mainTitle;
  const mainDescription = cmsPage?.mainDescription || t.mainDescription;

  return (
    <section className="relative py-20 lg:py-28 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-9">
        {/* Main Heading + Description */}
        <ScrollReveal variants={fadeUp} className="mb-12 lg:mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
            <h2 className="font-montserrat font-light text-[40px] md:text-[56px] lg:text-[72px] uppercase text-text-dark leading-[0.95]">
              {mainTitle.split("\n").map((line: string, i: number) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <div className="flex items-end">
              <p className="font-inter font-light text-[14px] lg:text-[16px] leading-[1.6] text-text-dark max-w-[520px]">
                {mainDescription}
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Stats Row */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 mb-12 lg:mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
        >
          {/* Active Tenders */}
          <motion.div
            variants={staggerItem}
            className="bg-gray-100 rounded-[14px] p-6 lg:p-8"
          >
            <p className="font-inter font-light text-[12px] lg:text-[14px] text-text-dark/60 uppercase tracking-wider mb-3">
              Active Tenders
            </p>
            <p className="font-montserrat font-light text-[48px] lg:text-[64px] text-text-dark leading-[1]">
              {t.stats.activeTenders}
            </p>
          </motion.div>

          {/* Pipeline Value */}
          <motion.div
            variants={staggerItem}
            className="bg-gray-100 rounded-[14px] p-6 lg:p-8"
          >
            <p className="font-inter font-light text-[12px] lg:text-[14px] text-text-dark/60 uppercase tracking-wider mb-3">
              Pipeline Value
            </p>
            <p className="font-montserrat font-light text-[48px] lg:text-[64px] text-text-dark leading-[1] mb-2">
              {t.stats.pipelineValue}
            </p>
            <p className="font-inter font-light text-[12px] lg:text-[13px] text-text-dark/50">
              {t.stats.pipelineLabel}
            </p>
          </motion.div>

          {/* Pending Awards */}
          <motion.div
            variants={staggerItem}
            className="bg-gray-100 rounded-[14px] p-6 lg:p-8"
          >
            <p className="font-inter font-light text-[12px] lg:text-[14px] text-text-dark/60 uppercase tracking-wider mb-3">
              Pending Awards
            </p>
            <p className="font-montserrat font-light text-[48px] lg:text-[64px] text-text-dark leading-[1] mb-2">
              {t.stats.pendingAwards}
            </p>
            <div className="mt-3">
              <div className="w-full bg-gray-300 rounded-full h-[4px]">
                <div className="bg-text-dark rounded-full h-[4px] w-[50%]" />
              </div>
              <p className="font-inter font-light text-[12px] lg:text-[13px] text-text-dark/50 mt-2">
                {t.stats.pendingLabel}
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Search Bar + Filter */}
        <ScrollReveal variants={fadeUp} className="mb-10 lg:mb-14">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dark/40"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
              <input
                type="text"
                placeholder={t.searchPlaceholder}
                className="w-full h-[50px] lg:h-[56px] pl-12 pr-4 border border-gray-300 rounded-[10px] font-inter font-light text-[14px] text-text-dark placeholder:text-text-dark/40 focus:outline-none focus:border-text-dark transition-colors"
              />
            </div>
            <div className="relative">
              <select className="appearance-none h-[50px] lg:h-[56px] px-5 pr-10 border border-gray-300 rounded-[10px] font-inter font-light text-[14px] text-text-dark bg-white focus:outline-none focus:border-text-dark transition-colors cursor-pointer">
                <option>{t.filterLabel}</option>
              </select>
              <svg
                className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-dark/40"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </div>
          </div>
        </ScrollReveal>

        {/* Tender Cards Grid - 3 columns, 2 rows */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
        >
          {t.tenders.map((tender, index) => (
            <motion.div
              key={index}
              variants={staggerItem}
              className="border border-gray-200 rounded-[14px] p-6 lg:p-8 border-l-[4px] border-l-text-dark flex flex-col"
            >
              {/* Top: ID + Status */}
              <div className="flex items-center justify-between mb-4">
                <span className="font-inter font-light text-[13px] text-text-dark/50">
                  {tender.id}
                </span>
                <span
                  className={`font-inter font-medium text-[11px] uppercase tracking-wider px-3 py-1 rounded-full ${
                    tender.status === "ACTIVE" || tender.status === "AKTIF"
                      ? "bg-green-100 text-green-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {tender.status}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-montserrat font-semibold text-[16px] lg:text-[18px] leading-[1.3] text-text-dark uppercase mb-2">
                {tender.title}
              </h3>

              {/* Division */}
              <p className="font-inter font-light text-[13px] lg:text-[14px] text-text-dark/60 mb-6">
                {tender.division}
              </p>

              {/* Spacer */}
              <div className="flex-1" />

              {/* Bottom: Value + Deadline */}
              <div className="flex items-center justify-between mb-5 pt-4 border-t border-gray-100">
                <div>
                  <p className="font-inter font-light text-[11px] text-text-dark/50 uppercase tracking-wider mb-1">
                    Est. Value
                  </p>
                  <p className="font-montserrat font-semibold text-[16px] text-text-dark">
                    {tender.value}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-inter font-light text-[11px] text-text-dark/50 uppercase tracking-wider mb-1">
                    Deadline
                  </p>
                  <p className="font-inter font-normal text-[14px] text-text-dark">
                    {tender.deadline}
                  </p>
                </div>
              </div>

              {/* View Specifications Button */}
              <button className="w-full h-[44px] bg-text-dark text-white font-inter font-medium text-[13px] uppercase tracking-wider rounded-[8px] hover:bg-text-dark/90 transition-colors">
                {t.viewSpecifications}
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
