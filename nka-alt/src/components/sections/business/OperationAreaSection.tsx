"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeUp, scaleUp, stagger } from "@/lib/animations";

export default function OperationAreaSection() {
  return (
    <section className="relative bg-warm-white py-32 lg:py-44">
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
              Where We Operate
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h2
            variants={fadeUp}
            className="font-[family-name:var(--font-heading)] font-extralight text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.25] tracking-[-0.01em] text-navy max-w-2xl mb-16 lg:mb-20"
          >
            Operation <span className="text-gold italic font-light">Area</span>
          </motion.h2>

          {/* Map image */}
          <motion.div
            variants={scaleUp}
            className="relative w-full aspect-[16/9] lg:aspect-[21/9] overflow-hidden"
          >
            <Image
              src="/images/operation-map.webp"
              alt="NKA Operation Area Map — Halmahera Timur, Maluku Utara"
              fill
              className="object-contain"
              sizes="(max-width: 1400px) 100vw, 1400px"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
