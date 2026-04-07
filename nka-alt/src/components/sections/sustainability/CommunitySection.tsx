"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/animations";

const programs = [
  {
    title: "Education & Scholarships",
    description:
      "Providing scholarships, school renovations, and educational facilities for children in surrounding communities to ensure access to quality education.",
  },
  {
    title: "Health & Welfare",
    description:
      "Supporting community health through medical outreach programs, clean water infrastructure, and sanitation improvement initiatives in operational areas.",
  },
  {
    title: "Economic Empowerment",
    description:
      "Developing local SMEs through training, micro-financing support, and procurement partnerships that strengthen the regional economy.",
  },
  {
    title: "Infrastructure Development",
    description:
      "Building and maintaining roads, bridges, and public facilities that improve connectivity and quality of life for local communities.",
  },
];

export default function CommunitySection() {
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
              Community Development
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h2
            variants={fadeUp}
            className="font-[family-name:var(--font-heading)] font-extralight text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.25] tracking-[-0.01em] text-navy max-w-3xl mb-16 lg:mb-20"
          >
            Creating lasting{" "}
            <span className="text-gold italic font-light">positive impact</span>{" "}
            for local communities
          </motion.h2>

          {/* Programs grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            {programs.map((program, i) => (
              <motion.div
                key={program.title}
                variants={fadeUp}
                className="flex gap-6"
              >
                <span className="font-[family-name:var(--font-heading)] text-[48px] font-extralight text-gold/20 leading-none shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-[family-name:var(--font-heading)] font-light text-[20px] text-navy mb-4">
                    {program.title}
                  </h3>
                  <p className="font-[family-name:var(--font-body)] text-[14px] leading-[1.9] text-navy/55 font-light">
                    {program.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
