"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeUp, stagger } from "@/lib/animations";

export default function CompanyStructureSection() {
  return (
    <section className="relative bg-white py-32 lg:py-44">
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="text-center mb-16 lg:mb-24"
        >
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-4 mb-8">
            <div className="hr-gold" />
            <span className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.3em] text-gold uppercase">
              Organization
            </span>
            <div className="hr-gold" />
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="font-[family-name:var(--font-heading)] font-extralight text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.25] tracking-[-0.01em] text-navy"
          >
            Company{" "}
            <span className="text-gold italic font-light">Structure</span>
          </motion.h2>
        </motion.div>

        {/* Org chart image */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="relative w-full"
        >
          <Image
            src="/images/company-structure-img.png"
            alt="NKA Company Organization Structure"
            width={1400}
            height={800}
            className="w-full h-auto"
            sizes="(max-width: 1400px) 100vw, 1400px"
          />
        </motion.div>
      </div>
    </section>
  );
}
