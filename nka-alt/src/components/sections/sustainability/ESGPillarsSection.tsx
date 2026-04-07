"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/animations";

const pillars = [
  {
    label: "Environmental",
    title: "Protecting Our Environment",
    items: [
      "Progressive land rehabilitation and revegetation of mined areas with native species",
      "Water management systems to prevent contamination of local water sources",
      "Biodiversity monitoring programs including flora and fauna conservation",
      "Emission reduction initiatives and energy efficiency improvements",
      "Waste management and recycling programs across all operational sites",
    ],
  },
  {
    label: "Social",
    title: "Empowering Communities",
    items: [
      "Community development programs in education, health, and economic empowerment",
      "Local workforce recruitment and skills training for surrounding communities",
      "Infrastructure development including roads, clean water, and public facilities",
      "Support for local SMEs and micro-enterprises through partnership programs",
      "Cultural preservation and respect for indigenous community rights",
    ],
  },
  {
    label: "Governance",
    title: "Transparent & Accountable",
    items: [
      "Compliance with Indonesian mining regulations and international standards",
      "Regular environmental impact assessments and third-party audits",
      "Anti-corruption policies and ethical business conduct framework",
      "Transparent reporting on ESG metrics and sustainability performance",
      "Stakeholder engagement through regular dialogue and public consultations",
    ],
  },
];

export default function ESGPillarsSection() {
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
              ESG Framework
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h2
            variants={fadeUp}
            className="font-[family-name:var(--font-heading)] font-extralight text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.25] tracking-[-0.01em] text-navy max-w-2xl mb-16 lg:mb-20"
          >
            Three Pillars of{" "}
            <span className="text-gold italic font-light">Sustainability</span>
          </motion.h2>

          {/* Pillars grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-10">
            {pillars.map((pillar) => (
              <motion.div
                key={pillar.label}
                variants={fadeUp}
                className="border border-navy/8 bg-white p-10 lg:p-12"
              >
                <span className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.3em] text-gold uppercase">
                  {pillar.label}
                </span>
                <h3 className="font-[family-name:var(--font-heading)] font-light text-[22px] leading-[1.3] text-navy mt-4 mb-8">
                  {pillar.title}
                </h3>
                <ul className="space-y-4">
                  {pillar.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 font-[family-name:var(--font-body)] text-[14px] leading-[1.8] text-navy/55 font-light"
                    >
                      <span className="text-gold mt-1 shrink-0">&#8226;</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
