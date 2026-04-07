"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/animations";

export default function CommitmentSection() {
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
              Our Commitment
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h2
            variants={fadeUp}
            className="font-[family-name:var(--font-heading)] font-extralight text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.25] tracking-[-0.01em] text-navy max-w-3xl mb-16"
          >
            Balancing{" "}
            <span className="text-gold italic font-light">
              economic growth
            </span>{" "}
            with environmental stewardship and social responsibility
          </motion.h2>

          {/* Two-column paragraphs */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <motion.p
              variants={fadeUp}
              className="font-[family-name:var(--font-body)] text-[15px] leading-[1.9] text-navy/60 font-light"
            >
              As a subsidiary of PT ANTAM Tbk, NKA is deeply committed to
              responsible mining practices that minimize environmental impact
              while maximizing value for all stakeholders. Our sustainability
              framework is built upon three pillars: environmental protection,
              social empowerment, and transparent governance.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="font-[family-name:var(--font-body)] text-[15px] leading-[1.9] text-navy/60 font-light"
            >
              We believe that long-term business success is inseparable from
              the well-being of the communities and ecosystems in which we
              operate. Every phase of our mining process — from exploration to
              post-mining rehabilitation — is guided by strict environmental
              standards and a genuine commitment to leaving a positive legacy.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
