"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/animations";

export default function RecruitmentSection() {
  return (
    <section className="relative py-32 lg:py-44 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}
          className="max-w-[900px]"
        >
          {/* Section label */}
          <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
            <div className="hr-gold" />
            <span className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.3em] text-gold uppercase">
              Recruitment
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="font-[family-name:var(--font-heading)] font-light text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.25] tracking-[-0.01em] text-navy mb-16"
          >
            Join Our Team
          </motion.h2>

          {/* Content paragraphs */}
          <motion.p
            variants={fadeUp}
            className="font-[family-name:var(--font-body)] text-[15px] lg:text-[16px] leading-[1.9] text-text-light mb-8"
          >
            PT NKA is committed to providing equal employment opportunities and
            continuously seeks talented professionals with experience in the mining
            industry. We invite individuals who are highly motivated, show initiative,
            and are passionate about making a real contribution in a dynamic work
            environment.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="font-[family-name:var(--font-body)] text-[15px] lg:text-[16px] leading-[1.9] text-text-light mb-8"
          >
            If you meet these criteria, we invite you to send your resume in Adobe
            Acrobat (PDF) format to the email address:{" "}
            <a
              href="mailto:recruitment@pt-nka.co.id"
              className="font-semibold text-gold hover:text-gold-dark transition-colors duration-300"
            >
              recruitment@pt-nka.co.id
            </a>
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="font-[family-name:var(--font-body)] text-[15px] lg:text-[16px] leading-[1.9] text-text-light mb-8"
          >
            Please note that only candidates who meet the qualifications required for
            available positions will be contacted. However, all applications received
            will be kept on file as a reference for future opportunities.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="font-[family-name:var(--font-body)] text-[15px] lg:text-[16px] leading-[1.9] text-text-light"
          >
            We thank you for your interest and trust in joining PT NKA.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
