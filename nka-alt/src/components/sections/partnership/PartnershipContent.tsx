"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/animations";

const opportunities = [
  {
    id: "NKA-2026-017",
    scope: "Haul Road Rehabilitation — Phase III",
    deadline: "30 Apr 2026",
    value: "$2.4M",
  },
  {
    id: "NKA-2026-023",
    scope: "Processing Plant Electrical Upgrade",
    deadline: "15 May 2026",
    value: "$1.8M",
  },
  {
    id: "NKA-2026-031",
    scope: "Tailings Management System Expansion",
    deadline: "01 Jun 2026",
    value: "$5.1M",
  },
];

const vendorStandards = [
  {
    title: "ISO 9001 Compliance",
    description: "Quality management certification required for tier-1 contractors",
  },
  {
    title: "Financial Stability",
    description: "3 years audited financial statements, liquidity ratio > 1.5",
  },
  {
    title: "Legal Clearance",
    description: "No pending litigation or environmental citations",
  },
  {
    title: "HSE Mandate",
    description: "Zero-incident safety record for $5M+ projects",
  },
];

export default function PartnershipContent() {
  return (
    <section className="relative py-32 lg:py-44 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12">
          {/* LEFT — 8 columns */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="lg:col-span-8"
          >
            {/* Opportunity Index */}
            <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
              <div className="hr-gold" />
              <span className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.3em] text-gold uppercase">
                Opportunity Index
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="font-[family-name:var(--font-heading)] font-light text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.25] tracking-[-0.01em] text-navy mb-12"
            >
              Active Tenders
            </motion.h2>

            {/* Table */}
            <motion.div variants={fadeUp} className="overflow-x-auto mb-20">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="border-b border-navy/10">
                    <th className="font-[family-name:var(--font-body)] text-[10px] font-medium tracking-[0.2em] text-gold uppercase text-left pb-4 pr-6">
                      ID
                    </th>
                    <th className="font-[family-name:var(--font-body)] text-[10px] font-medium tracking-[0.2em] text-gold uppercase text-left pb-4 pr-6">
                      Project Scope
                    </th>
                    <th className="font-[family-name:var(--font-body)] text-[10px] font-medium tracking-[0.2em] text-gold uppercase text-left pb-4 pr-6">
                      Deadline
                    </th>
                    <th className="font-[family-name:var(--font-body)] text-[10px] font-medium tracking-[0.2em] text-gold uppercase text-left pb-4">
                      Est. Value
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {opportunities.map((opp, index) => (
                    <tr
                      key={index}
                      className="border-b border-navy/5 hover:bg-navy/[0.02] transition-colors duration-300"
                    >
                      <td className="font-[family-name:var(--font-body)] text-[13px] font-medium text-navy py-5 pr-6">
                        {opp.id}
                      </td>
                      <td className="font-[family-name:var(--font-body)] text-[13px] text-text-light py-5 pr-6">
                        {opp.scope}
                      </td>
                      <td className="font-[family-name:var(--font-body)] text-[13px] text-text-light py-5 pr-6">
                        {opp.deadline}
                      </td>
                      <td className="font-[family-name:var(--font-heading)] text-[14px] font-medium text-navy py-5">
                        {opp.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>

            {/* Vendor Standards */}
            <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
              <div className="hr-gold" />
              <span className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.3em] text-gold uppercase">
                Essential Vendor Standards
              </span>
            </motion.div>

            <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {vendorStandards.map((standard, index) => (
                <motion.div key={index} variants={fadeUp} className="group">
                  <div className="flex items-start gap-4">
                    <span className="font-[family-name:var(--font-heading)] text-[28px] font-extralight text-gold/40 leading-none mt-[-2px]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h4 className="font-[family-name:var(--font-heading)] text-[15px] font-medium text-navy mb-2">
                        {standard.title}
                      </h4>
                      <p className="font-[family-name:var(--font-body)] text-[13px] leading-[1.7] text-text-light">
                        {standard.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT — 4 columns */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="lg:col-span-4"
          >
            {/* Vendor Registration Card */}
            <motion.div
              variants={fadeUp}
              className="border border-navy/10 border-t-2 border-t-gold p-8 mb-8"
            >
              <h3 className="font-[family-name:var(--font-heading)] text-[18px] font-medium text-navy mb-6">
                Register as Vendor
              </h3>

              <div className="space-y-5">
                {/* Company Entity */}
                <div>
                  <label className="block font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.15em] text-navy/60 uppercase mb-2">
                    Company Entity
                  </label>
                  <input
                    type="text"
                    placeholder="PT Example Corporation"
                    className="w-full border border-navy/10 px-4 py-3 font-[family-name:var(--font-body)] text-[13px] text-navy placeholder:text-navy/30 focus:outline-none focus:border-gold transition-colors duration-300 bg-transparent"
                    readOnly
                  />
                </div>

                {/* Tax ID */}
                <div>
                  <label className="block font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.15em] text-navy/60 uppercase mb-2">
                    Tax ID
                  </label>
                  <input
                    type="text"
                    placeholder="XX.XXX.XXX.X-XXX.XXX"
                    className="w-full border border-navy/10 px-4 py-3 font-[family-name:var(--font-body)] text-[13px] text-navy placeholder:text-navy/30 focus:outline-none focus:border-gold transition-colors duration-300 bg-transparent"
                    readOnly
                  />
                </div>

                {/* Primary Email */}
                <div>
                  <label className="block font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.15em] text-navy/60 uppercase mb-2">
                    Primary Email
                  </label>
                  <input
                    type="email"
                    placeholder="procurement@company.com"
                    className="w-full border border-navy/10 px-4 py-3 font-[family-name:var(--font-body)] text-[13px] text-navy placeholder:text-navy/30 focus:outline-none focus:border-gold transition-colors duration-300 bg-transparent"
                    readOnly
                  />
                </div>

                {/* Industrial Specialization */}
                <div>
                  <label className="block font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.15em] text-navy/60 uppercase mb-2">
                    Industrial Specialization
                  </label>
                  <select
                    className="w-full border border-navy/10 px-4 py-3 font-[family-name:var(--font-body)] text-[13px] text-navy/30 focus:outline-none focus:border-gold transition-colors duration-300 bg-transparent appearance-none"
                    disabled
                  >
                    <option>Select specialization</option>
                    <option>Heavy Equipment & Machinery</option>
                    <option>Civil & Infrastructure</option>
                    <option>Electrical & Instrumentation</option>
                    <option>Environmental Services</option>
                    <option>Logistics & Transport</option>
                  </select>
                </div>

                {/* Consent */}
                <div className="flex items-start gap-3 pt-2">
                  <input
                    type="checkbox"
                    className="mt-1 accent-gold"
                    disabled
                  />
                  <span className="font-[family-name:var(--font-body)] text-[12px] leading-[1.6] text-text-light">
                    I confirm that the information provided is accurate and agree to
                    NKA&apos;s vendor onboarding terms.
                  </span>
                </div>

                {/* Submit */}
                <button
                  type="button"
                  className="w-full mt-4 bg-navy text-white px-7 py-3.5 font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.15em] uppercase hover:bg-gold transition-colors duration-500 cursor-default"
                >
                  Initiate Onboarding
                </button>
              </div>
            </motion.div>

            {/* Resource Downloads */}
            <motion.div variants={fadeUp} className="border border-navy/10 p-8">
              <h4 className="font-[family-name:var(--font-body)] text-[11px] font-medium tracking-[0.3em] text-gold uppercase mb-6">
                Resources
              </h4>

              <div className="space-y-5">
                {/* Tender Guide */}
                <a
                  href="#"
                  className="group flex items-start gap-4 hover:opacity-80 transition-opacity duration-300"
                >
                  <div className="w-10 h-10 flex items-center justify-center border border-navy/10 shrink-0">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="text-gold"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="12" y1="18" x2="12" y2="12" />
                      <polyline points="9 15 12 18 15 15" />
                    </svg>
                  </div>
                  <div>
                    <span className="block font-[family-name:var(--font-heading)] text-[14px] font-medium text-navy group-hover:text-gold transition-colors duration-300">
                      Tender Guide v4.2
                    </span>
                    <span className="font-[family-name:var(--font-body)] text-[11px] text-text-light">
                      PDF &middot; 2.4 MB
                    </span>
                  </div>
                </a>

                {/* Annual Briefing */}
                <a
                  href="#"
                  className="group flex items-start gap-4 hover:opacity-80 transition-opacity duration-300"
                >
                  <div className="w-10 h-10 flex items-center justify-center border border-navy/10 shrink-0">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="text-gold"
                    >
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                  </div>
                  <div>
                    <span className="block font-[family-name:var(--font-heading)] text-[14px] font-medium text-navy group-hover:text-gold transition-colors duration-300">
                      Annual Briefing
                    </span>
                    <span className="font-[family-name:var(--font-body)] text-[11px] text-text-light">
                      DEC 01
                    </span>
                  </div>
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
