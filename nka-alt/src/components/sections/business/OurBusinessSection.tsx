"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/animations";

export default function OurBusinessSection() {
  return (
    <section className="relative bg-white py-32 lg:py-44">
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          {/* Section label */}
          <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
            <div className="hr-gold" />
            <span className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.3em] text-gold uppercase">
              Our Business
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h2
            variants={fadeUp}
            className="font-[family-name:var(--font-heading)] font-extralight text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.25] tracking-[-0.01em] text-navy max-w-3xl mb-16"
          >
            Committed to producing{" "}
            <span className="text-gold italic font-light">
              high-quality nickel ore
            </span>{" "}
            through the best operational standards
          </motion.h2>

          {/* Two-column paragraphs */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <motion.p
              variants={fadeUp}
              className="font-[family-name:var(--font-body)] text-[15px] leading-[1.9] text-navy/60 font-light"
            >
              PT Nusa Karya Arindo (NKA) is a nickel mining company focused on
              open-pit mining operations with the implementation of efficient,
              safe, and environmentally friendly mining practices. We are
              committed to producing high-quality nickel ore through the best
              operational standards and compliance with applicable regulations in
              Indonesia.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="font-[family-name:var(--font-body)] text-[15px] leading-[1.9] text-navy/60 font-light"
            >
              In addition to production activities, NKA actively conducts
              exploration to increase resource reserves to support long-term
              business sustainability. The company also implements community
              development and empowerment programs as part of its commitment to
              creating added value for stakeholders.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
