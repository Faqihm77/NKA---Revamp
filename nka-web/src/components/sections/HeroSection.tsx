"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import SplitText from "@/components/ui/SplitText";
import { useLocale, content } from "@/lib/i18n";
import { useCmsPage, useCmsBlock } from "@/lib/cms-context";
import { cmsImageUrl, isCmsImage } from "@/lib/cms";

export default function HeroSection() {
  const { locale } = useLocale();
  const t = content[locale].hero;
  const cmsPage = useCmsPage();
  const heroImage = (cmsPage?.heroImage && cmsImageUrl(cmsPage.heroImage)) || "/images/hero-bg.webp";
  const heroTitle1 = cmsPage?.heroTitle?.split("\n")[0] || t.welcome;
  const heroTitle2 = cmsPage?.heroTitle?.split("\n")[1] || t.toNka;
  const scrollDown = cmsPage?.heroScrollText || t.scrollDown;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.3, 0.7]);

  return (
    <section
      ref={ref}
      className="relative h-screen min-h-[700px] max-h-[1000px] w-full overflow-hidden"
    >
      {/* Background with parallax */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <Image
          src={heroImage}
          alt="NKA Mining Operations"
          fill
          className="object-cover"
          priority
          sizes="100vw"
          unoptimized={isCmsImage(heroImage)}
        />
      </motion.div>

      {/* Mining overlay image */}
      <div className="absolute inset-0 top-[30%]">
        <Image
          src="/images/hero-overlay.webp"
          alt=""
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </div>

      {/* Gradient overlays — subtle, preserving full BG visibility */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-primary-dark/30 to-transparent"
        style={{ opacity: overlayOpacity }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-[160px] bg-gradient-to-t from-primary-dark/80 to-transparent" />

      {/* Hero Text */}
      <div className="absolute inset-0 flex items-center justify-end">
        <div className="max-w-[1440px] mx-auto w-full px-6 lg:px-9">
          <div className="text-right">
            <h1 className="font-montserrat font-normal text-white text-[48px] sm:text-[72px] lg:text-[96px] leading-[0.9] tracking-tight">
              <span className="block overflow-hidden">
                <SplitText text={heroTitle1} delay={0.5} />
              </span>
              <span className="block overflow-hidden">
                <SplitText text={heroTitle2} delay={0.9} />
              </span>
            </h1>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-12 left-6 lg:left-14 flex items-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
      >
        <motion.div
          className="w-[50px] h-[50px] lg:w-[73px] lg:h-[73px] flex items-center justify-center"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="1.5"
            className="rotate-45"
          >
            <path d="M7 7h10v10" />
            <path d="M7 17L17 7" />
          </svg>
        </motion.div>
        <span className="text-white/50 text-[14px] lg:text-[16px] font-inter tracking-wide">
          {scrollDown}
        </span>
      </motion.div>
    </section>
  );
}
