"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeUp, stagger, slideInLeft, slideInRight } from "@/lib/animations";

const concessionDetails = [
  { label: "Location", value: "Kabupaten Halmahera Timur, Maluku Utara" },
  { label: "Status", value: "IUP Operasi Produksi" },
  { label: "Concession Area", value: "\u00B1 20,763 hectares" },
];

const operationAreas = [
  "Tanjung Buli",
  "Sangaji Utara",
  "Moronopo",
  "Sangaji Tenggara",
  "Sangaji Selatan",
];

export default function MiningDetailsSection() {
  return (
    <section className="relative py-32 lg:py-44 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/mining-area-bg.png"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-navy-deep/85" />
      </div>

      {/* Subtle dot pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="w-full h-full bg-repeat"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-8 lg:px-16">
        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left column — Concession Area */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            <motion.div variants={slideInLeft} className="flex items-center gap-4 mb-8">
              <div className="hr-gold" />
              <span className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.3em] text-gold uppercase">
                Concession
              </span>
            </motion.div>

            <motion.h2
              variants={slideInLeft}
              className="font-[family-name:var(--font-heading)] font-extralight text-[clamp(1.6rem,3vw,2.5rem)] leading-[1.25] tracking-[-0.01em] text-white mb-12"
            >
              Area <span className="text-gold-light italic font-light">Konsesi</span>
            </motion.h2>

            {/* Detail items */}
            <motion.div variants={stagger} className="space-y-6">
              {concessionDetails.map((item) => (
                <motion.div
                  key={item.label}
                  variants={fadeUp}
                  className="border-b border-white/[0.06] pb-6"
                >
                  <span className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.2em] text-gold/70 uppercase block mb-2">
                    {item.label}
                  </span>
                  <span className="font-[family-name:var(--font-body)] text-[15px] leading-[1.7] text-white/80 font-light">
                    {item.value}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* Operation Areas */}
            <motion.div variants={fadeUp} className="mt-8 pb-6">
              <span className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.2em] text-gold/70 uppercase block mb-4">
                Operation Areas
              </span>
              <div className="flex flex-wrap gap-2">
                {operationAreas.map((area) => (
                  <span
                    key={area}
                    className="font-[family-name:var(--font-body)] text-[12px] font-light text-white/70 border border-white/10 px-4 py-2 hover:border-gold/30 hover:text-gold-light transition-colors duration-300"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Note */}
            <motion.p
              variants={fadeUp}
              className="mt-6 font-[family-name:var(--font-body)] text-[13px] leading-[1.8] text-white/40 font-light italic"
            >
              The concession area is located within the nickel belt of Halmahera
              Island, one of the most mineral-rich regions in eastern Indonesia.
            </motion.p>
          </motion.div>

          {/* Right column — Mining Characteristics */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            <motion.div variants={slideInRight} className="flex items-center gap-4 mb-8">
              <div className="hr-gold" />
              <span className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.3em] text-gold uppercase">
                Operations
              </span>
            </motion.div>

            <motion.h2
              variants={slideInRight}
              className="font-[family-name:var(--font-heading)] font-extralight text-[clamp(1.6rem,3vw,2.5rem)] leading-[1.25] tracking-[-0.01em] text-white mb-12"
            >
              Mining{" "}
              <span className="text-gold-light italic font-light">
                Characteristics
              </span>
            </motion.h2>

            {/* Characteristic items */}
            <motion.div variants={stagger} className="space-y-6">
              <motion.div
                variants={fadeUp}
                className="border-b border-white/[0.06] pb-6"
              >
                <span className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.2em] text-gold/70 uppercase block mb-2">
                  Method
                </span>
                <span className="font-[family-name:var(--font-body)] text-[15px] leading-[1.7] text-white/80 font-light">
                  Open-pit mining
                </span>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="border-b border-white/[0.06] pb-6"
              >
                <span className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.2em] text-gold/70 uppercase block mb-2">
                  Focus
                </span>
                <span className="font-[family-name:var(--font-body)] text-[15px] leading-[1.7] text-white/80 font-light">
                  Nickel ore production
                </span>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="border-b border-white/[0.06] pb-6"
              >
                <span className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.2em] text-gold/70 uppercase block mb-2">
                  Lifecycle
                </span>
                <span className="font-[family-name:var(--font-body)] text-[15px] leading-[1.7] text-white/80 font-light">
                  Including exploration for reserve enhancement
                </span>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="border-b border-white/[0.06] pb-6"
              >
                <span className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.2em] text-gold/70 uppercase block mb-2">
                  Commodity
                </span>
                <span className="font-[family-name:var(--font-body)] text-[15px] leading-[1.7] text-white/80 font-light">
                  Nickel
                </span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
