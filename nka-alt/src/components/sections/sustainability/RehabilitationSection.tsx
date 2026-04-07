"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/animations";

const stats = [
  { value: "500+", label: "Hectares Rehabilitated" },
  { value: "50K+", label: "Trees Planted" },
  { value: "95%", label: "Water Recycled" },
  { value: "Zero", label: "Major Incidents" },
];

export default function RehabilitationSection() {
  return (
    <section className="relative bg-navy-deep py-32 lg:py-44">
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          {/* Section label */}
          <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
            <div className="w-8 h-[1px] bg-gold/40" />
            <span className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.3em] text-gold-light/70 uppercase">
              Impact & Progress
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h2
            variants={fadeUp}
            className="font-[family-name:var(--font-heading)] font-extralight text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.25] tracking-[-0.01em] text-white max-w-3xl mb-8"
          >
            Land Rehabilitation &{" "}
            <span className="text-gold-light italic font-light">
              Environmental Recovery
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="font-[family-name:var(--font-body)] text-[15px] leading-[1.9] text-white/50 font-light max-w-2xl mb-20"
          >
            NKA implements progressive rehabilitation of mined-out areas,
            restoring land to productive use through revegetation with native
            species and soil conservation techniques. Our post-mining landscape
            management ensures ecological balance and supports local livelihoods.
          </motion.p>

          {/* Stats grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                className="border-t border-white/10 pt-8"
              >
                <span className="font-[family-name:var(--font-heading)] text-[clamp(2rem,4vw,3.5rem)] font-extralight text-gold-light tracking-[-0.02em]">
                  {stat.value}
                </span>
                <p className="font-[family-name:var(--font-body)] text-[12px] font-medium tracking-[0.2em] text-white/40 uppercase mt-3">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
