"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { fadeUp, stagger, slideInLeft, slideInRight } from "@/lib/animations";

export default function HistorySection() {
  return (
    <section className="relative bg-white py-32 lg:py-44">
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Image */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={slideInLeft}
            className="relative aspect-[4/5] lg:aspect-[3/4] overflow-hidden"
          >
            <Image
              src="/images/who-we-are-history-img.webp"
              alt="NKA History - Mining operations and heritage"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {/* Decorative shape overlay */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 lg:w-48 lg:h-48 opacity-20">
              <Image
                src="/images/who-we-are-shape.webp"
                alt=""
                fill
                className="object-contain"
                sizes="200px"
              />
            </div>
          </motion.div>

          {/* Right: Text content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
              <div className="hr-gold" />
              <span className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.3em] text-gold uppercase">
                Our Story
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="font-[family-name:var(--font-heading)] font-extralight text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.25] tracking-[-0.01em] text-navy mb-8"
            >
              Our <span className="text-gold italic font-light">History</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="font-[family-name:var(--font-body)] text-[15px] leading-[1.9] text-text-muted mb-8"
            >
              Founded in 2012 as a subsidiary of PT ANTAM Tbk, Nusa Karya Arindo
              initially operated in the provision of heavy equipment, surveying
              services, and mining operations as a mining contractor. In September
              2022, Nusa Karya Arindo transitioned into a company engaged in nickel
              ore mining after receiving the transfer of a Mining Business License
              (IUP) from PT ANTAM Tbk.
            </motion.p>

            <motion.div variants={fadeUp}>
              <Link
                href="/who-we-are#history"
                className="inline-flex items-center gap-3 font-[family-name:var(--font-body)] text-[12px] font-medium tracking-[0.15em] text-gold uppercase hover:text-gold-light transition-colors duration-500 group"
              >
                Read More
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
