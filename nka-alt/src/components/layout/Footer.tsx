"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeUp, stagger } from "@/lib/animations";

export default function Footer() {
  return (
    <footer className="relative bg-navy-deep text-white">
      {/* Top divider */}
      <div className="w-full h-[1px] bg-white/[0.06]" />

      <div className="max-w-[1400px] mx-auto px-8 lg:px-16 py-20 lg:py-24">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8"
        >
          {/* Logo & About — span 4 */}
          <motion.div variants={fadeUp} className="lg:col-span-4">
            <Image
              src="/images/logo-nka-white.png"
              alt="NKA"
              width={80}
              height={40}
              className="h-7 w-auto mb-6 opacity-70"
            />
            <p className="font-[family-name:var(--font-body)] text-[13px] leading-[1.9] text-white/35 max-w-xs">
              A leading nickel mining company committed to sustainable mining
              industry development in Indonesia.
            </p>
            <div className="flex gap-4 mt-8">
              {[
                { label: "Instagram", d: "M2 2h20v20H2zM12 7a5 5 0 110 10 5 5 0 010-10z" },
                { label: "LinkedIn", d: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 4a2 2 0 100 4 2 2 0 000-4z" },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:border-gold/40 hover:bg-gold/5 transition-all duration-300"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-white/40"
                  >
                    <path d={social.d} />
                  </svg>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Navigation — span 2 */}
          <motion.div variants={fadeUp} className="lg:col-span-2">
            <h4 className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.2em] text-white/25 uppercase mb-6">
              Navigate
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Who We Are", href: "/who-we-are" },
                { label: "Business", href: "/business" },
                { label: "Sustainability", href: "#" },
                { label: "News", href: "/news" },
                { label: "Career", href: "/career" },
              ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="font-[family-name:var(--font-body)] text-[13px] text-white/40 hover:text-gold-light transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                )
              )}
            </ul>
          </motion.div>

          {/* Address — span 3 */}
          <motion.div variants={fadeUp} className="lg:col-span-3">
            <h4 className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.2em] text-white/25 uppercase mb-6">
              Head Office
            </h4>
            <p className="font-[family-name:var(--font-body)] text-[13px] leading-[1.9] text-white/40">
              ANTAM Office Park, Tower B, Lt.9
              <br />
              Jl. TB Simatupang No.1
              <br />
              Tanjung Barat, Jagakarsa
              <br />
              Jakarta Selatan 12530
            </p>
          </motion.div>

          {/* Contact — span 3 */}
          <motion.div variants={fadeUp} className="lg:col-span-3">
            <h4 className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.2em] text-white/25 uppercase mb-6">
              Contact
            </h4>
            <div className="space-y-3 font-[family-name:var(--font-body)] text-[13px] text-white/40">
              <p>+6221 2963 4988</p>
              <p>+6221 536 1342</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-[family-name:var(--font-body)] text-[11px] text-white/20">
            &copy; {new Date().getFullYear()} PT Nusa Karya Arindo. All rights reserved.
          </p>
          <p className="font-[family-name:var(--font-body)] text-[11px] text-white/20">
            by EPIK
          </p>
        </div>
      </div>
    </footer>
  );
}
