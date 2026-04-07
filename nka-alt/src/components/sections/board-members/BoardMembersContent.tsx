"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { fadeUp, stagger } from "@/lib/animations";

type Tab = "directors" | "commissioner";

interface BoardMember {
  name: string;
  title: string;
  image: string;
}

const directors: BoardMember[] = [
  {
    name: "Khaidir Said",
    title: "President Director",
    image: "/images/director-1.png",
  },
  {
    name: "Agung Adrianto",
    title: "Operations Director",
    image: "/images/director-2.png",
  },
  {
    name: "Dito Yulianto",
    title: "Director of Finance, Risk Management & HR",
    image: "/images/director-3.png",
  },
];

const commissioners: BoardMember[] = [
  {
    name: "Wisnu Danandi Haryanto",
    title: "President Commissioner",
    image: "/images/commissioner-1.png",
  },
];

const contentVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.25, ease: "easeIn" as const },
  },
};

function MemberCard({ member, index }: { member: BoardMember; index: number }) {
  return (
    <motion.div variants={fadeUp} className="group">
      {/* Photo */}
      <div className="relative aspect-[3/4] overflow-hidden bg-navy/5">
        <Image
          src={member.image}
          alt={member.name}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
        />
        {/* Subtle overlay on hover */}
        <div className="absolute inset-0 bg-navy/0 transition-colors duration-500 group-hover:bg-navy/5" />
      </div>

      {/* Info */}
      <div className="mt-6">
        <h3 className="font-[family-name:var(--font-heading)] text-[15px] font-semibold uppercase tracking-[0.12em] text-navy">
          {member.name}
        </h3>
        <p className="mt-1.5 font-[family-name:var(--font-body)] text-[13px] font-light text-navy/50 leading-[1.6]">
          {member.title}
        </p>
      </div>
    </motion.div>
  );
}

export default function BoardMembersContent() {
  const [activeTab, setActiveTab] = useState<Tab>("directors");

  const tabs: { key: Tab; label: string }[] = [
    { key: "directors", label: "Directors" },
    { key: "commissioner", label: "Commissioner" },
  ];

  return (
    <section className="bg-white py-32 lg:py-44">
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16">
        {/* Tab Switcher */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="flex items-center gap-4 mb-20"
        >
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`
                font-[family-name:var(--font-body)] text-[12px] font-medium uppercase tracking-[0.2em]
                px-6 py-3 border transition-all duration-400
                ${
                  activeTab === tab.key
                    ? "border-gold text-navy bg-gold/5"
                    : "border-navy/15 text-navy/40 hover:border-navy/30 hover:text-navy/60"
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === "directors" && (
            <motion.div
              key="directors"
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {/* Section heading */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeUp}
                className="mb-16"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-8 h-[1px] bg-gold" />
                  <span className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.35em] text-gold uppercase">
                    Board of Directors
                  </span>
                </div>
                <h2 className="font-[family-name:var(--font-heading)] text-[clamp(2rem,4vw,3.2rem)] font-extralight leading-[1.2] tracking-[-0.01em] text-navy">
                  Our Directors
                </h2>
              </motion.div>

              {/* Directors Grid */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={stagger}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14"
              >
                {directors.map((member, index) => (
                  <MemberCard key={member.name} member={member} index={index} />
                ))}
              </motion.div>
            </motion.div>
          )}

          {activeTab === "commissioner" && (
            <motion.div
              key="commissioner"
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {/* Section heading */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeUp}
                className="mb-16"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-8 h-[1px] bg-gold" />
                  <span className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.35em] text-gold uppercase">
                    Board of Commissioner
                  </span>
                </div>
                <h2 className="font-[family-name:var(--font-heading)] text-[clamp(2rem,4vw,3.2rem)] font-extralight leading-[1.2] tracking-[-0.01em] text-navy">
                  Our Commissioner
                </h2>
              </motion.div>

              {/* Commissioner Card — single, centered with max-width */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={stagger}
                className="max-w-sm"
              >
                {commissioners.map((member, index) => (
                  <MemberCard key={member.name} member={member} index={index} />
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
