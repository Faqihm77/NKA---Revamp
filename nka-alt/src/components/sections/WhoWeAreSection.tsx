"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeUp, stagger } from "@/lib/animations";

export default function WhoWeAreSection() {
  return (
    <section id="who-we-are" className="relative bg-white">
      {/* Top part — text introduction with lots of whitespace */}
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16 pt-32 lg:pt-44 pb-20 lg:pb-28">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="max-w-3xl"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
            <div className="hr-gold" />
            <span className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.3em] text-gold uppercase">
              Who We Are
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="font-[family-name:var(--font-heading)] font-light text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.25] tracking-[-0.01em] text-navy mb-8"
          >
            A subsidiary of PT ANTAM Tbk, pioneering{" "}
            <span className="text-gold italic">sustainable nickel mining</span>{" "}
            in Indonesia since 2012.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="font-[family-name:var(--font-body)] text-[15px] leading-[1.9] text-text-muted max-w-2xl"
          >
            In September 2022, Nusa Karya Arindo transitioned from a mining
            contractor providing heavy equipment and surveying services into a
            fully integrated nickel ore mining company, following the transfer
            of a Mining Business License (IUP) from PT ANTAM Tbk.
          </motion.p>
        </motion.div>
      </div>

      {/* Full-bleed image with overlay text */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="relative w-full h-[60vh] lg:h-[70vh]"
      >
        <Image
          src="/images/who-we-are-hero.webp"
          alt="NKA Mining site with workers and heavy equipment"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-navy-deep/40" />

        {/* Floating stats on the image */}
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-[1400px] mx-auto px-8 lg:px-16 pb-12 lg:pb-16 w-full">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {[
                { number: "2012", label: "Established" },
                { number: "15K+", label: "Hectares" },
                { number: "2,000+", label: "Employees" },
                { number: "1.8%+", label: "Ni Content" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }}
                  className="border-l border-white/20 pl-4 lg:pl-6"
                >
                  <div className="font-[family-name:var(--font-heading)] text-[clamp(1.5rem,3vw,2.2rem)] font-light text-white tracking-tight">
                    {stat.number}
                  </div>
                  <div className="font-[family-name:var(--font-body)] text-[11px] tracking-[0.15em] text-white/50 uppercase mt-1">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
