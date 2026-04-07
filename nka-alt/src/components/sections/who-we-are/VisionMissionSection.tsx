"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeUp, stagger } from "@/lib/animations";

const visionPoints = [
  "Consistently conduct nickel ore operations and production in a safe, effective, reliable, and environmentally responsible manner.",
  "Always place environmental management and conservation as top priorities across all business activities.",
  "Achieve the best occupational safety and health performance in Indonesia\u2019s nickel mining industry.",
];

const missionPoints = [
  "Carry out environmentally responsible nickel ore mining through best practices in the global mining industry.",
  "Conduct exploration activities to increase reserves and support long-term business sustainability.",
  "Deliver competitive returns and significant benefits to shareholders, the government, and society.",
  "Develop competent, globally minded human resources and foster self-reliant communities.",
];

export default function VisionMissionSection() {
  return (
    <section className="relative">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
        {/* Vision Panel */}
        <div className="relative overflow-hidden">
          {/* Background image */}
          <Image
            src="/images/vision-bg.webp"
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-navy-deep/80" />

          {/* Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="relative z-10 flex flex-col justify-center h-full px-8 lg:px-16 py-32 lg:py-44 max-w-[700px] ml-auto"
          >
            <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
              <div className="w-8 h-[1px] bg-gold/60" />
              <span className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.3em] text-gold uppercase">
                Vision
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="font-[family-name:var(--font-heading)] font-extralight text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.25] tracking-[-0.01em] text-white mb-10"
            >
              Our <span className="text-gold-light italic font-light">Vision</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="font-[family-name:var(--font-heading)] font-light text-[clamp(1rem,1.5vw,1.25rem)] leading-[1.6] text-white/90 mb-10 italic"
            >
              &ldquo;To Become the Best Environmentally Friendly Nickel Producer in
              Indonesia&rdquo;
            </motion.p>

            <motion.ul variants={stagger} className="space-y-5">
              {visionPoints.map((point, i) => (
                <motion.li
                  key={i}
                  variants={fadeUp}
                  className="flex gap-4 font-[family-name:var(--font-body)] text-[14px] leading-[1.8] text-white/60"
                >
                  <span className="text-gold font-medium mt-0.5 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {point}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>

        {/* Mission Panel */}
        <div className="relative overflow-hidden">
          {/* Background image */}
          <Image
            src="/images/mission-bg.webp"
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          {/* Teal overlay */}
          <div className="absolute inset-0 bg-[#0a3d3d]/85" />

          {/* Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="relative z-10 flex flex-col justify-center h-full px-8 lg:px-16 py-32 lg:py-44 max-w-[700px]"
          >
            <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
              <div className="w-8 h-[1px] bg-gold/60" />
              <span className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.3em] text-gold uppercase">
                Mission
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="font-[family-name:var(--font-heading)] font-extralight text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.25] tracking-[-0.01em] text-white mb-10"
            >
              Our <span className="text-gold-light italic font-light">Mission</span>
            </motion.h2>

            <motion.ul variants={stagger} className="space-y-5">
              {missionPoints.map((point, i) => (
                <motion.li
                  key={i}
                  variants={fadeUp}
                  className="flex gap-4 font-[family-name:var(--font-body)] text-[14px] leading-[1.8] text-white/60"
                >
                  <span className="text-gold font-medium mt-0.5 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {point}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
