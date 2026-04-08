"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLocale, content } from "@/lib/i18n";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/animations";

export default function TenderContent() {
  const { locale } = useLocale();
  const t = content[locale].tenderPage;
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredTenders = t.tenders.filter((tender) => {
    const matchesSearch =
      searchQuery === "" ||
      tender.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tender.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" ||
      tender.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  return (
    <section className="relative py-20 lg:py-28 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-9">
        {/* Section Title */}
        <ScrollReveal variants={fadeUp} className="mb-10 lg:mb-14">
          <h2 className="font-montserrat font-light text-[32px] md:text-[44px] lg:text-[56px] uppercase text-text-dark leading-[0.95] mb-4">
            {t.mainTitle.split("\n").map((line: string, i: number) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="font-montserrat font-light text-[14px] lg:text-[16px] leading-[1.6] text-text-dark/70 max-w-[640px]">
            {t.mainDescription}
          </p>
        </ScrollReveal>

        {/* Search & Filter Row */}
        <ScrollReveal variants={fadeUp} className="mb-8">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dark/40"
                width="18"
                height="18"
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
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full h-[46px] pl-11 pr-4 border border-gray-300 rounded-lg font-montserrat text-[14px] text-text-dark placeholder:text-text-dark/40 focus:outline-none focus:border-text-dark/60 transition-colors"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="appearance-none h-[46px] px-4 pr-10 border border-gray-300 rounded-lg font-montserrat text-[14px] text-text-dark bg-white focus:outline-none focus:border-text-dark/60 transition-colors cursor-pointer bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%233F3936%22%20stroke-width%3D%222%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cpath%20d%3D%22M6%209l6%206%206-6%22/%3E%3C/svg%3E')] bg-no-repeat bg-[right_12px_center]"
            >
              <option value="all">{t.filterLabel}</option>
              <option value={locale === "id" ? "aktif" : "active"}>
                {locale === "id" ? "Aktif" : "Active"}
              </option>
              <option
                value={locale === "id" ? "segera ditutup" : "closing soon"}
              >
                {locale === "id" ? "Segera Ditutup" : "Closing Soon"}
              </option>
            </select>
          </div>
        </ScrollReveal>

        {/* Tender Table */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={staggerContainer}
        >
          {/* Table Header - Desktop */}
          <motion.div
            variants={staggerItem}
            className="hidden md:grid grid-cols-[100px_1fr_180px_140px_130px_140px] gap-4 items-center px-6 py-4 bg-primary-dark rounded-t-lg"
          >
            <span className="font-montserrat font-medium text-[12px] text-white uppercase tracking-wider">
              {locale === "id" ? "No." : "No."}
            </span>
            <span className="font-montserrat font-medium text-[12px] text-white uppercase tracking-wider">
              {locale === "id" ? "Judul Tender" : "Tender Title"}
            </span>
            <span className="font-montserrat font-medium text-[12px] text-white uppercase tracking-wider">
              {locale === "id" ? "Divisi" : "Division"}
            </span>
            <span className="font-montserrat font-medium text-[12px] text-white uppercase tracking-wider">
              {locale === "id" ? "Est. Nilai" : "Est. Value"}
            </span>
            <span className="font-montserrat font-medium text-[12px] text-white uppercase tracking-wider">
              {locale === "id" ? "Batas Waktu" : "Deadline"}
            </span>
            <span className="font-montserrat font-medium text-[12px] text-white uppercase tracking-wider text-center">
              Status
            </span>
          </motion.div>

          {/* Table Rows */}
          {filteredTenders.length > 0 ? (
            filteredTenders.map((tender, index) => (
              <motion.div
                key={index}
                variants={staggerItem}
                className={`group cursor-pointer transition-colors hover:bg-gray-50 ${
                  index % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                } ${
                  index === filteredTenders.length - 1 ? "rounded-b-lg" : ""
                } border-b border-gray-100 last:border-b-0`}
              >
                {/* Desktop Row */}
                <div className="hidden md:grid grid-cols-[100px_1fr_180px_140px_130px_140px] gap-4 items-center px-6 py-5">
                  <span className="font-montserrat text-[13px] text-text-dark/60">
                    {tender.id}
                  </span>
                  <div>
                    <p className="font-montserrat font-medium text-[14px] text-text-dark leading-[1.4] group-hover:text-primary-dark transition-colors">
                      {tender.title}
                    </p>
                  </div>
                  <span className="font-montserrat text-[13px] text-text-dark/60">
                    {tender.division}
                  </span>
                  <span className="font-montserrat font-medium text-[14px] text-text-dark">
                    {tender.value}
                  </span>
                  <span className="font-montserrat text-[13px] text-text-dark/70">
                    {tender.deadline}
                  </span>
                  <div className="flex justify-center">
                    <span
                      className={`inline-block font-montserrat font-medium text-[11px] uppercase tracking-wider px-3 py-1.5 rounded-full ${
                        tender.status === "ACTIVE" || tender.status === "AKTIF"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-amber-50 text-amber-700 border border-amber-200"
                      }`}
                    >
                      {tender.status}
                    </span>
                  </div>
                </div>

                {/* Mobile Card */}
                <div className="md:hidden px-5 py-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-montserrat text-[12px] text-text-dark/50">
                      {tender.id}
                    </span>
                    <span
                      className={`font-montserrat font-medium text-[11px] uppercase tracking-wider px-3 py-1 rounded-full ${
                        tender.status === "ACTIVE" || tender.status === "AKTIF"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-amber-50 text-amber-700 border border-amber-200"
                      }`}
                    >
                      {tender.status}
                    </span>
                  </div>
                  <p className="font-montserrat font-medium text-[14px] text-text-dark leading-[1.4] mb-2">
                    {tender.title}
                  </p>
                  <p className="font-montserrat text-[12px] text-text-dark/50 mb-3">
                    {tender.division}
                  </p>
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div>
                      <p className="font-montserrat text-[10px] text-text-dark/40 uppercase tracking-wider">
                        {locale === "id" ? "Est. Nilai" : "Est. Value"}
                      </p>
                      <p className="font-montserrat font-medium text-[14px] text-text-dark">
                        {tender.value}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-montserrat text-[10px] text-text-dark/40 uppercase tracking-wider">
                        {locale === "id" ? "Batas Waktu" : "Deadline"}
                      </p>
                      <p className="font-montserrat text-[13px] text-text-dark">
                        {tender.deadline}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="px-6 py-12 text-center border border-gray-100 rounded-b-lg">
              <p className="font-montserrat text-[14px] text-text-dark/50">
                {locale === "id"
                  ? "Tidak ada tender yang ditemukan."
                  : "No tenders found."}
              </p>
            </div>
          )}
        </motion.div>

        {/* Results count */}
        <div className="mt-4 px-1">
          <p className="font-montserrat text-[12px] text-text-dark/40">
            {locale === "id"
              ? `Menampilkan ${filteredTenders.length} dari ${t.tenders.length} tender`
              : `Showing ${filteredTenders.length} of ${t.tenders.length} tenders`}
          </p>
        </div>
      </div>
    </section>
  );
}
