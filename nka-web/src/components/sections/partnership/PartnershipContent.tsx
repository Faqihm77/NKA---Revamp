"use client";

import { useState } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLocale, content } from "@/lib/i18n";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/animations";
import { motion } from "framer-motion";
import { useCmsPage } from "@/lib/cms-context";

function CheckIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function ScaleIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 3l5 5-5 5" />
      <path d="M21 8H9" />
      <path d="M8 21l-5-5 5-5" />
      <path d="M3 16h12" />
    </svg>
  );
}

function ShieldCheckIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

const standardIcons = [CheckIcon, ShieldIcon, ScaleIcon, ShieldCheckIcon];

export default function PartnershipContent() {
  const { locale } = useLocale();
  const t = content[locale].partnershipPage;
  const cmsPage = useCmsPage();
  const partnershipBlock = cmsPage?.layout?.find((b: { blockType: string }) => b.blockType === "partnership");
  const pageTitle = partnershipBlock?.title || t.title;
  const vendorStandards = partnershipBlock?.vendorStandards || t.vendorStandards;
  const registerTitle = partnershipBlock?.registerTitle || t.registerTitle;
  const registerSubtitle = partnershipBlock?.registerSubtitle || t.registerSubtitle;
  const [consentChecked, setConsentChecked] = useState(false);

  return (
    <section className="relative py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-9">
        {/* Page Title */}
        <ScrollReveal variants={fadeUp}>
          <h2 className="font-montserrat font-light text-[28px] md:text-[36px] lg:text-[40px] leading-[1.15] uppercase text-black mb-10 lg:mb-14">
            {pageTitle}
          </h2>
        </ScrollReveal>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left column */}
          <div className="lg:col-span-8">
            {/* Opportunity Index label */}
            <ScrollReveal variants={fadeUp} delay={0.1}>
              <div className="flex items-center gap-4 mb-8">
                <span className="text-[13px] font-inter text-gray-500 uppercase tracking-widest whitespace-nowrap">
                  &mdash; {t.opportunityIndex}
                </span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>
            </ScrollReveal>

            {/* Data Table */}
            <ScrollReveal variants={fadeUp} delay={0.15}>
              <div className="overflow-x-auto mb-12">
                <table className="w-full min-w-[580px]">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="text-left font-inter text-[12px] font-semibold uppercase tracking-wider text-gray-500 px-4 py-3">
                        {t.tableHeaders.id}
                      </th>
                      <th className="text-left font-inter text-[12px] font-semibold uppercase tracking-wider text-gray-500 px-4 py-3">
                        {t.tableHeaders.projectScope}
                      </th>
                      <th className="text-left font-inter text-[12px] font-semibold uppercase tracking-wider text-gray-500 px-4 py-3">
                        {t.tableHeaders.deadline}
                      </th>
                      <th className="text-right font-inter text-[12px] font-semibold uppercase tracking-wider text-gray-500 px-4 py-3">
                        {t.tableHeaders.estValue}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {t.opportunities.map((opp, idx) => (
                      <tr
                        key={idx}
                        className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                      >
                        <td className="font-mono text-[13px] text-gray-700 px-4 py-4">
                          {opp.id}
                        </td>
                        <td className="px-4 py-4">
                          <div className="font-inter text-[14px] font-medium text-black">
                            {opp.title}
                          </div>
                          <div className="font-inter text-[12px] text-gray-400 mt-0.5">
                            {opp.division}
                          </div>
                        </td>
                        <td className="font-inter text-[13px] text-gray-600 px-4 py-4">
                          {opp.deadline}
                        </td>
                        <td className="font-inter text-[14px] font-medium text-black text-right px-4 py-4">
                          {opp.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ScrollReveal>

            {/* Vendor Standards */}
            <ScrollReveal variants={fadeUp} delay={0.2}>
              <div className="bg-gray-50 rounded-lg p-6 lg:p-8">
                <h3 className="font-montserrat font-semibold text-[18px] lg:text-[20px] text-black mb-6">
                  {vendorStandards}
                </h3>
                <motion.div
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-80px" }}
                >
                  {t.standards.map((standard, idx) => {
                    const IconComp = standardIcons[idx];
                    return (
                      <motion.div
                        key={idx}
                        variants={staggerItem}
                        className="flex gap-4"
                      >
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600">
                          <IconComp />
                        </div>
                        <div>
                          <h4 className="font-inter text-[14px] font-semibold text-black mb-1">
                            {standard.title}
                          </h4>
                          <p className="font-inter text-[13px] leading-[1.6] text-gray-500">
                            {standard.description}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right column */}
          <div className="lg:col-span-4">
            {/* Register as Vendor Card */}
            <ScrollReveal variants={fadeUp} delay={0.25}>
              <div className="border-t-4 border-black bg-white shadow-lg rounded-b-lg p-6 lg:p-8 mb-8">
                <h3 className="font-montserrat font-bold text-[18px] lg:text-[20px] text-black mb-1">
                  {registerTitle}
                </h3>
                <p className="font-inter text-[13px] text-gray-400 mb-6">
                  {registerSubtitle}
                </p>

                <form
                  onSubmit={(e) => e.preventDefault()}
                  className="space-y-4"
                >
                  {/* Company Entity */}
                  <div>
                    <label className="block font-inter text-[12px] font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                      {t.formLabels.company}
                    </label>
                    <input
                      type="text"
                      placeholder={t.formPlaceholders.company}
                      className="w-full font-inter text-[14px] border border-gray-200 rounded px-3 py-2.5 text-black placeholder:text-gray-300 focus:outline-none focus:border-black transition-colors"
                    />
                  </div>

                  {/* Tax Identification */}
                  <div>
                    <label className="block font-inter text-[12px] font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                      {t.formLabels.tax}
                    </label>
                    <input
                      type="text"
                      placeholder={t.formPlaceholders.tax}
                      className="w-full font-inter text-[14px] border border-gray-200 rounded px-3 py-2.5 text-black placeholder:text-gray-300 focus:outline-none focus:border-black transition-colors"
                    />
                  </div>

                  {/* Primary Email */}
                  <div>
                    <label className="block font-inter text-[12px] font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                      {t.formLabels.email}
                    </label>
                    <input
                      type="email"
                      placeholder={t.formPlaceholders.email}
                      className="w-full font-inter text-[14px] border border-gray-200 rounded px-3 py-2.5 text-black placeholder:text-gray-300 focus:outline-none focus:border-black transition-colors"
                    />
                  </div>

                  {/* Industrial Specialization */}
                  <div>
                    <label className="block font-inter text-[12px] font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                      {t.formLabels.specialization}
                    </label>
                    <select
                      className="w-full font-inter text-[14px] border border-gray-200 rounded px-3 py-2.5 text-gray-300 focus:outline-none focus:border-black transition-colors bg-white appearance-none"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        {t.formPlaceholders.specialization}
                      </option>
                      <option value="mining" className="text-black">Mining Operations</option>
                      <option value="engineering" className="text-black">Civil Engineering</option>
                      <option value="logistics" className="text-black">Logistics & Supply</option>
                      <option value="technology" className="text-black">Technology & Systems</option>
                      <option value="environmental" className="text-black">Environmental Services</option>
                    </select>
                  </div>

                  {/* Consent Checkbox */}
                  <div className="flex items-start gap-3 pt-2">
                    <input
                      type="checkbox"
                      id="consent"
                      checked={consentChecked}
                      onChange={(e) => setConsentChecked(e.target.checked)}
                      className="mt-0.5 w-4 h-4 border-gray-300 rounded accent-black"
                    />
                    <label
                      htmlFor="consent"
                      className="font-inter text-[12px] leading-[1.5] text-gray-500 cursor-pointer"
                    >
                      {t.consent}
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-black text-white font-montserrat font-semibold text-[13px] uppercase tracking-wider py-3.5 rounded hover:bg-gray-900 transition-colors mt-2"
                  >
                    {t.submitButton}
                  </button>
                </form>
              </div>
            </ScrollReveal>

            {/* Resource Downloads */}
            <ScrollReveal variants={fadeUp} delay={0.3}>
              <div className="space-y-3">
                {t.resources.map((resource, idx) => (
                  <div
                    key={idx}
                    className="bg-gray-100 rounded-lg px-5 py-4 flex items-center justify-between hover:bg-gray-200 transition-colors cursor-pointer group"
                  >
                    <div>
                      <div className="font-inter text-[14px] font-medium text-black">
                        {resource.name}
                      </div>
                      <div className="font-inter text-[12px] text-gray-400 mt-0.5">
                        {resource.meta}
                      </div>
                    </div>
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-gray-400 group-hover:text-black transition-colors"
                    >
                      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
