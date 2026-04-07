"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useLocale, content } from "@/lib/i18n";

export default function Navbar() {
  const { locale, setLocale } = useLocale();
  const t = content[locale].nav;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const navLinks = [
    { label: t.home, href: "/" },
    { label: t.whoWeAre, href: "/who-we-are" },
    { label: t.business, href: "/business" },
    { label: t.partnership, href: "/partnership" },
    { label: t.report, href: "#" },
    { label: t.news, href: "/news" },
    { label: t.career, href: "/career" },
  ];

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
          scrolled
            ? "bg-primary-dark/95 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-9 flex items-center justify-between h-[64px] lg:h-[88px]">
          {/* Logo */}
          <a href="#" className="relative w-[60px] h-[34px] sm:w-[80px] sm:h-[45px] lg:w-[126px] lg:h-[71px] shrink-0">
            <Image
              src="/images/logo-nka-white.png"
              alt="NKA Logo"
              fill
              className={`object-contain transition-all duration-500 ${
                scrolled && !mobileOpen ? "" : "brightness-0 invert"
              }`}
              priority
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-white text-[15px] xl:text-[16px] font-montserrat tracking-wide hover:opacity-80 transition-opacity relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Right side: Language + Search */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-3 px-3 py-2 rounded-[10px] backdrop-blur-[7px] bg-white/10">
              <button
                onClick={() => setLocale("en")}
                className={`text-[18px] font-inter font-medium transition-opacity ${
                  locale === "en" ? "text-white" : "text-white/50"
                }`}
              >
                EN
              </button>
              <div className="w-[2px] h-3 bg-white" />
              <button
                onClick={() => setLocale("id")}
                className={`text-[18px] font-inter font-medium transition-opacity ${
                  locale === "id" ? "text-white" : "text-white/50"
                }`}
              >
                ID
              </button>
            </div>
            <button className="text-white hover:opacity-80 transition-opacity p-2">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white p-2 z-50 relative"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-primary-dark/98 backdrop-blur-md flex flex-col items-center justify-center gap-6 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                className="text-white text-xl font-montserrat tracking-wide"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </motion.a>
            ))}
            <div className="flex items-center gap-4 mt-6">
              <button
                onClick={() => { setLocale("en"); setMobileOpen(false); }}
                className={`text-lg font-inter font-medium ${locale === "en" ? "text-white" : "text-white/50"}`}
              >
                EN
              </button>
              <div className="w-[2px] h-4 bg-white" />
              <button
                onClick={() => { setLocale("id"); setMobileOpen(false); }}
                className={`text-lg font-inter font-medium ${locale === "id" ? "text-white" : "text-white/50"}`}
              >
                ID
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
