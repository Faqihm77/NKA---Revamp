"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLocale, content } from "@/lib/i18n";
import { useCmsPage, useCmsBlock } from "@/lib/cms-context";
import { cmsImageUrl, isCmsImage } from "@/lib/cms";
import { fadeUp, scaleUp } from "@/lib/animations";

export default function CompanyProfileSection() {
  const { locale } = useLocale();
  const t = content[locale].companyProfile;
  const cmsBlock = useCmsBlock("video");
  const profileTitle = cmsBlock?.sectionTitle || t.title;
  const profileSubtitle = cmsBlock?.subtitle || t.subtitle;
  const profileThumbnail = (cmsBlock?.thumbnail && cmsImageUrl(cmsBlock.thumbnail)) || "/images/company-profile-video.webp";

  return (
    <section className="relative py-20 lg:py-28 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-9">
        {/* Title */}
        <ScrollReveal variants={fadeUp} className="text-center mb-8 lg:mb-10">
          <h2 className="font-montserrat font-light text-[28px] lg:text-[32px] leading-[1.75] uppercase text-black">
            {profileTitle}
          </h2>
        </ScrollReveal>

        {/* Video Thumbnail */}
        <ScrollReveal variants={scaleUp}>
          <div className="relative w-full max-w-[736px] mx-auto h-[300px] lg:h-[396px] rounded-lg overflow-hidden group cursor-pointer">
            <Image
              src={profileThumbnail}
              alt="NKA Company Profile"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 736px"
            />
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/50 transition-opacity duration-500 group-hover:bg-black/40" />

            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="white"
                  className="ml-1"
                >
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
              </motion.div>
            </div>

            {/* Company name overlay */}
            <div className="absolute bottom-8 left-8 lg:bottom-12 lg:left-16">
              <p className="font-montserrat font-light text-white text-[24px] lg:text-[36px] uppercase leading-[1.2] whitespace-pre-line">
                {profileSubtitle}
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
