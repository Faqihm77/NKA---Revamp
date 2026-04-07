"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeUp, stagger } from "@/lib/animations";

const businesses = [
  {
    image: "/images/product-nickel-1.webp",
    title: "Nickel Ore Mining",
    description: "High-quality nickel ore with 1.8%+ Ni content through responsible open-pit methods.",
  },
  {
    image: "/images/product-nickel-2.webp",
    title: "Processing & Derivatives",
    description: "Nickel matte, ferronickel, and battery-grade materials for the EV ecosystem.",
  },
];

export default function DataStatement() {
  return (
    <section className="relative bg-navy-deep py-32 lg:py-44 overflow-hidden">
      {/* Subtle background pattern */}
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
        {/* Section intro */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="mb-20 lg:mb-28"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
            <div className="hr-gold" />
            <span className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.3em] text-gold uppercase">
              What We Do
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="font-[family-name:var(--font-heading)] font-light text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.25] tracking-[-0.01em] text-white max-w-2xl"
          >
            Building Indonesia&apos;s position in the{" "}
            <span className="text-gold-light italic">global nickel supply chain</span>
          </motion.h2>
        </motion.div>

        {/* Business cards — editorial hover style */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}
          className="grid grid-cols-1 lg:grid-cols-2 gap-[1px] bg-white/[0.06]"
        >
          {businesses.map((biz, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="group relative bg-navy-deep overflow-hidden cursor-pointer"
            >
              {/* Image — fills on hover */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={biz.image}
                  alt={biz.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-navy-deep/30 group-hover:bg-navy-deep/10 transition-colors duration-500" />
              </div>

              {/* Content */}
              <div className="p-8 lg:p-10">
                <h3 className="font-[family-name:var(--font-heading)] text-[18px] lg:text-[20px] font-medium text-white mb-3 group-hover:text-gold-light transition-colors duration-300">
                  {biz.title}
                </h3>
                <p className="font-[family-name:var(--font-body)] text-[13px] leading-[1.8] text-white/40 mb-6">
                  {biz.description}
                </p>
                <div className="flex items-center gap-2 font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.15em] text-gold/70 uppercase group-hover:text-gold-light transition-colors duration-300">
                  <span>Learn More</span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="group-hover:translate-x-1 transition-transform duration-300"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>

              {/* Bottom gold line on hover */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
