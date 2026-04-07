"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const gradientOpacity = useTransform(scrollYProgress, [0, 0.5], [0.3, 0.7]);

  return (
    <section ref={ref} className="relative h-screen overflow-hidden bg-navy-deep">
      {/* Layer 1: Background with parallax — moves down on scroll */}
      <motion.div style={{ y: bgY, scale }} className="absolute inset-0">
        <Image
          src="/images/hero-bg.webp"
          alt="NKA Mining Operations"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </motion.div>

      {/* Layer 2: Overlay image — fixed position, no parallax */}
      <div className="absolute inset-x-0 top-[30%] bottom-0">
        <Image
          src="/images/hero-overlay.webp"
          alt=""
          fill
          priority
          className="object-cover object-top"
          sizes="100vw"
        />
      </div>

      {/* Dynamic gradient overlay — opacity increases on scroll */}
      <motion.div
        style={{ opacity: gradientOpacity }}
        className="absolute inset-0 bg-navy-deep"
      />

      {/* Readability overlays */}
      <div className="absolute inset-0 bg-navy-deep/40" />
      <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-gradient-to-t from-navy-deep to-transparent" />
      <div className="absolute top-0 left-0 right-0 h-[200px] bg-gradient-to-b from-navy-deep/50 to-transparent" />

      {/* Center-aligned content — moves UP on scroll (opposite to bg) */}
      <motion.div
        style={{ opacity, y: textY }}
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-8"
      >
        {/* Overline */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex items-center gap-4 mb-8"
        >
          <div className="w-6 h-[1px] bg-gold/60" />
          <span className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.35em] text-gold-light/80 uppercase">
            PT Nusa Karya Arindo
          </span>
          <div className="w-6 h-[1px] bg-gold/60" />
        </motion.div>

        {/* Main heading — wider overflow container to prevent clipping */}
        <div className="overflow-hidden px-4">
          <motion.h1
            initial={{ y: 80 }}
            animate={{ y: 0 }}
            transition={{ delay: 0.6, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="font-[family-name:var(--font-heading)] font-extralight text-[clamp(2.5rem,6.5vw,5.5rem)] leading-[1.15] tracking-[-0.02em] text-white drop-shadow-[0_2px_20px_rgba(0,0,0,0.5)]"
          >
            Powering the Future
          </motion.h1>
        </div>
        <div className="overflow-hidden px-4">
          <motion.h1
            initial={{ y: 80 }}
            animate={{ y: 0 }}
            transition={{ delay: 0.75, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="font-[family-name:var(--font-heading)] font-extralight text-[clamp(2.5rem,6.5vw,5.5rem)] leading-[1.15] tracking-[-0.02em] text-white drop-shadow-[0_2px_20px_rgba(0,0,0,0.5)]"
          >
            of <span className="text-gold-light italic font-light">Nickel</span>
          </motion.h1>
        </div>

        {/* Sub text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-8 max-w-lg font-[family-name:var(--font-body)] text-[14px] leading-[1.8] text-white/60 font-light drop-shadow-[0_1px_8px_rgba(0,0,0,0.4)]"
        >
          Driving Indonesia&apos;s nickel industry forward through responsible
          mining and a commitment to sustainable growth.
        </motion.p>

        {/* CTA */}
        <motion.a
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          href="#who-we-are"
          className="mt-10 inline-flex items-center gap-3 border border-white/25 px-7 py-3 font-[family-name:var(--font-body)] text-[12px] font-medium tracking-[0.15em] text-white/80 uppercase hover:border-gold/50 hover:text-gold-light transition-all duration-500"
        >
          Discover More
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </motion.a>
      </motion.div>

      {/* Scroll line at bottom */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-16 bg-gradient-to-b from-transparent to-gold/40 origin-top z-10"
      />
    </section>
  );
}
