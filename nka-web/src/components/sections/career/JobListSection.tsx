"use client";

import { motion } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLocale, content } from "@/lib/i18n";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/animations";

export default function JobListSection() {
  const { locale } = useLocale();
  const t = content[locale].careerPage;

  return (
    <section className="relative py-20 lg:py-28 bg-[#F4F2EE]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-9">
        {/* Section Header */}
        <ScrollReveal variants={fadeUp} className="mb-10 lg:mb-14">
          <h2 className="font-montserrat font-light text-[28px] md:text-[36px] lg:text-[40px] leading-[1.15] uppercase text-text-dark mb-3">
            {t.jobListTitle}
          </h2>
          <p className="font-montserrat font-light text-[14px] lg:text-[16px] text-text-dark/60">
            {t.jobListSubtitle}
          </p>
        </ScrollReveal>

        {/* Job Cards Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={staggerContainer}
        >
          {t.jobs.map(
            (
              job: {
                title: string;
                department: string;
                location: string;
                locationType: string;
                type: string;
                level: string;
                posted: string;
                applicantCount: number;
              },
              index: number
            ) => (
              <motion.div
                key={index}
                variants={staggerItem}
                className="group bg-white rounded-lg border border-gray-200 p-5 hover:shadow-md hover:border-gray-300 transition-all duration-200 cursor-pointer flex flex-col"
              >
                {/* Company Logo + Title */}
                <div className="flex items-start gap-3.5 mb-4">
                  {/* Square company logo */}
                  <div className="w-[48px] h-[48px] rounded-md bg-primary-dark flex items-center justify-center shrink-0">
                    <span className="font-montserrat font-bold text-[16px] text-white leading-none">
                      NKA
                    </span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-montserrat font-semibold text-[15px] text-[#0A66C2] leading-[1.3] group-hover:underline truncate">
                      {job.title}
                    </h3>
                    <p className="font-montserrat text-[13px] text-text-dark leading-[1.4] mt-0.5">
                      PT Nusa Karya Arindo
                    </p>
                    <p className="font-montserrat text-[12px] text-text-dark/55 leading-[1.4] mt-0.5">
                      {job.location} ({job.locationType})
                    </p>
                  </div>
                </div>

                {/* Job Meta Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  <span className="inline-flex items-center gap-1 font-montserrat text-[11px] text-text-dark/60 bg-gray-100 rounded-full px-2.5 py-1">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="shrink-0"
                    >
                      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                      <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
                    </svg>
                    {job.type}
                  </span>
                  <span className="inline-flex items-center gap-1 font-montserrat text-[11px] text-text-dark/60 bg-gray-100 rounded-full px-2.5 py-1">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="shrink-0"
                    >
                      <path d="M12 20V10" />
                      <path d="M18 20V4" />
                      <path d="M6 20v-4" />
                    </svg>
                    {job.level}
                  </span>
                </div>

                {/* Department */}
                <p className="font-montserrat text-[12px] text-text-dark/50 mb-4">
                  {job.department}
                </p>

                {/* Spacer */}
                <div className="flex-1" />

                {/* Footer: Posted time + Applicants */}
                <div className="flex items-center gap-2 text-text-dark/40 mb-4">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="shrink-0"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span className="font-montserrat text-[11px]">
                    {job.posted} {t.postedAgo}
                  </span>
                  <span className="text-[11px]">·</span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="shrink-0"
                  >
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  <span className="font-montserrat text-[11px]">
                    {job.applicantCount} {t.applicants}
                  </span>
                </div>

                {/* Apply Button */}
                <button className="w-full h-[36px] rounded-full bg-[#0a0a5c] text-white font-montserrat font-semibold text-[13px] hover:bg-[#07074a] active:bg-[#050538] transition-colors">
                  {t.applyNow}
                </button>
              </motion.div>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
}
