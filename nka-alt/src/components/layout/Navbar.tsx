"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "Who We Are", href: "/who-we-are" },
  { label: "Business", href: "/business" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "News", href: "/news" },
  { label: "Career", href: "/career" },
  { label: "Partnership", href: "/partnership" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? "bg-white/95 backdrop-blur-lg shadow-[0_1px_0_rgba(0,0,0,0.06)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-8 lg:px-16 flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link href="/" className="relative z-10">
            <Image
              src="/images/logo-nka-white.png"
              alt="NKA"
              width={72}
              height={36}
              className={`h-7 w-auto transition-all duration-500 ${
                scrolled ? "brightness-0" : ""
              }`}
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`font-[family-name:var(--font-body)] text-[13px] font-medium transition-colors duration-300 ${
                  scrolled
                    ? "text-text/70 hover:text-text"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right */}
          <div className="flex items-center gap-5">
            <div
              className={`hidden lg:flex items-center gap-2 text-[12px] font-medium transition-colors duration-300 ${
                scrolled ? "text-text/40" : "text-white/40"
              }`}
            >
              <button className={`transition-colors ${scrolled ? "text-text hover:text-gold" : "text-white hover:text-gold-light"}`}>
                EN
              </button>
              <span>/</span>
              <button className={`transition-colors ${scrolled ? "hover:text-gold" : "hover:text-gold-light"}`}>
                ID
              </button>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden relative w-8 h-8 flex flex-col justify-center items-center gap-[5px]"
              aria-label="Toggle menu"
            >
              <span
                className={`w-5 h-[1.5px] transition-all duration-300 ${
                  mobileOpen
                    ? `rotate-45 translate-y-[3.5px] ${scrolled ? "bg-text" : "bg-white"}`
                    : scrolled
                    ? "bg-text"
                    : "bg-white"
                }`}
              />
              <span
                className={`w-5 h-[1.5px] transition-all duration-300 ${
                  mobileOpen
                    ? `-rotate-45 -translate-y-[3.5px] ${scrolled ? "bg-text" : "bg-white"}`
                    : scrolled
                    ? "bg-text"
                    : "bg-white"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-navy-deep flex flex-col items-start justify-center px-8 gap-6"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-[family-name:var(--font-heading)] text-[28px] font-light text-white/80 hover:text-gold-light transition-colors"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
