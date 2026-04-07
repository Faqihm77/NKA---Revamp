"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeUp, stagger } from "@/lib/animations";

export default function ProductSection() {
  return (
    <section id="products" className="relative bg-warm-white overflow-hidden">
      {/* Split layout — text left, image right */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
        {/* Left — content */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="flex flex-col justify-center px-8 lg:px-16 xl:pl-[max(4rem,calc((100vw-1400px)/2+4rem))] py-24 lg:py-32"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
            <div className="hr-gold" />
            <span className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.3em] text-gold uppercase">
              Company Profile
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="font-[family-name:var(--font-heading)] font-light text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.25] tracking-[-0.01em] text-navy mb-8"
          >
            Committed to responsible mining and{" "}
            <span className="text-gold italic">Indonesia&apos;s growth</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="font-[family-name:var(--font-body)] text-[14px] leading-[1.9] text-text-muted mb-10 max-w-lg"
          >
            As a key player in Indonesia&apos;s nickel sector, NKA produces high-quality
            nickel ore meeting international standards. Our operations support the
            electric vehicle battery ecosystem and downstream industrialization goals.
          </motion.p>

          {/* Key highlights */}
          <motion.div variants={fadeUp} className="space-y-5 mb-10">
            {[
              "Part of ANTAM Group — Indonesia's state mining enterprise",
              "Mining concessions spanning 15,000+ hectares in Sulawesi",
              "Environmental rehabilitation & community development programs",
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-gold mt-2 shrink-0" />
                <span className="font-[family-name:var(--font-body)] text-[13px] leading-[1.7] text-text-muted">
                  {item}
                </span>
              </div>
            ))}
          </motion.div>

          <motion.a
            variants={fadeUp}
            href="#"
            className="inline-flex items-center gap-3 border border-navy/15 px-7 py-3 font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.15em] text-navy uppercase hover:border-gold hover:text-gold transition-all duration-500 self-start"
          >
            View Company Profile
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.a>
        </motion.div>

        {/* Right — full-height image */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative min-h-[50vh] lg:min-h-full"
        >
          <Image
            src="/images/company-profile-video.webp"
            alt="NKA mining operations aerial view"
            fill
            className="object-cover"
            sizes="50vw"
          />
          {/* Play button overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <button className="w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-gold/20 hover:border-gold/40 transition-all duration-500 group">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="white"
                className="ml-1 group-hover:scale-110 transition-transform duration-300"
              >
                <polygon points="5,3 19,12 5,21" />
              </svg>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
