"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { fadeUp, stagger } from "@/lib/animations";

export default function BoardMembersPreview() {
  return (
    <section className="relative min-h-[60vh] overflow-hidden">
      {/* Background image */}
      <Image
        src="/images/board-members-bg.png"
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
      />
      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-navy-deep/70" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-transparent to-navy-deep/60" />

      {/* Content */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={stagger}
        className="relative z-10 flex flex-col items-center justify-center text-center h-full min-h-[60vh] px-8 lg:px-16 py-32 lg:py-44"
      >
        <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
          <div className="w-6 h-[1px] bg-gold/60" />
          <span className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.3em] text-gold-light/80 uppercase">
            Leadership
          </span>
          <div className="w-6 h-[1px] bg-gold/60" />
        </motion.div>

        <motion.h2
          variants={fadeUp}
          className="font-[family-name:var(--font-heading)] font-extralight text-[clamp(1.8rem,4vw,3.5rem)] leading-[1.25] tracking-[-0.01em] text-white mb-12"
        >
          Our Board{" "}
          <span className="text-gold-light italic font-light">Members</span>
        </motion.h2>

        <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 sm:gap-6">
          <Link
            href="/board-members#directors"
            className="inline-flex items-center justify-center gap-3 border border-white/25 px-8 py-3.5 font-[family-name:var(--font-body)] text-[12px] font-medium tracking-[0.15em] text-white/80 uppercase hover:border-gold/50 hover:text-gold-light transition-all duration-500"
          >
            Directors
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
          </Link>
          <Link
            href="/board-members#commissioner"
            className="inline-flex items-center justify-center gap-3 border border-white/25 px-8 py-3.5 font-[family-name:var(--font-body)] text-[12px] font-medium tracking-[0.15em] text-white/80 uppercase hover:border-gold/50 hover:text-gold-light transition-all duration-500"
          >
            Commissioner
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
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
