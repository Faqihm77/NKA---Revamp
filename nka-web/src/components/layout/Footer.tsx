"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLocale, content } from "@/lib/i18n";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/animations";

export default function Footer() {
  const { locale } = useLocale();
  const t = content[locale].footer;

  return (
    <footer className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-black">
        <Image
          src="/images/footer-bg.webp"
          alt=""
          fill
          className="object-cover opacity-40"
          sizes="100vw"
        />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-9 pt-16 lg:pt-20 pb-8">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16 mb-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {/* About */}
          <motion.div variants={staggerItem}>
            <h3 className="font-montserrat font-bold text-[20px] lg:text-[22px] text-white mb-4">
              {t.aboutTitle}
            </h3>
            <p className="font-montserrat font-medium text-[13px] lg:text-[14px] leading-[2] text-white">
              {t.aboutText}
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-6">
              <a
                href="#"
                className="text-white hover:opacity-70 transition-opacity"
                aria-label="Instagram"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="5" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="#"
                className="text-white hover:opacity-70 transition-opacity"
                aria-label="LinkedIn"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Address */}
          <motion.div variants={staggerItem}>
            <h3 className="font-montserrat font-bold text-[20px] lg:text-[22px] text-white mb-4">
              {t.addressTitle}
            </h3>
            <p className="font-montserrat font-medium text-[13px] lg:text-[14px] leading-[1.75] text-white whitespace-pre-line">
              {t.addressText}
            </p>
          </motion.div>

          {/* Contact */}
          <motion.div variants={staggerItem}>
            <h3 className="font-montserrat font-bold text-[20px] lg:text-[22px] text-white mb-4">
              {t.contactTitle}
            </h3>
            <div className="space-y-2">
              <p className="font-inter font-medium text-[13px] lg:text-[14px] text-white">
                {t.phone1}
              </p>
              <p className="font-inter font-medium text-[13px] lg:text-[14px] text-white">
                {t.phone2}
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <div className="w-full h-[1px] bg-white/20 mb-4" />

        {/* Copyright */}
        <p className="font-inter font-medium text-[13px] lg:text-[14px] text-grey">
          {t.copyright}
        </p>
      </div>
    </footer>
  );
}
