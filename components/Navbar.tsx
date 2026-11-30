"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Globe, Menu, X } from "lucide-react";
import { CampaignEmblem } from "./Ornaments";
import { useLanguage } from "./LanguageContext";

export function Navbar() {
  const { lang, toggleLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#home", label: t.nav.home },
    { href: "#vision", label: t.nav.vision },
    { href: "#role", label: t.nav.role },
    { href: "#guidelines", label: t.nav.guidelines },
    { href: "#apply", label: t.nav.apply },
    { href: "#faq", label: t.nav.faq },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-burgundy-deep/95 backdrop-blur-md border-b border-gold/25 py-3 shadow-2xl shadow-black/40"
          : "bg-gradient-to-b from-burgundy-deep/85 via-burgundy-deep/40 to-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Left: Custom Emblem + Active Language Wordmark */}
        <a
          href="#home"
          className="group flex min-w-0 items-center gap-2.5 sm:gap-3.5 focus:outline-none"
          aria-label="Maa Seeta Ki Khoj Home"
        >
          <CampaignEmblem
            animateOnMount
            className="h-8 w-8 sm:h-10 sm:w-10 shrink-0 transition-transform duration-500 group-hover:scale-105"
          />
          <span
            className={
              lang === "hi"
                ? "font-devanagari text-base sm:text-xl font-medium tracking-wide text-gold truncate"
                : "font-sans text-[11px] sm:text-sm font-medium tracking-[0.14em] sm:tracking-[0.26em] text-ivory/95 uppercase truncate"
            }
          >
            {t.nav.brand}
          </span>
        </a>

        {/* Right: Desktop Navigation + Language Toggle */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative font-sans text-xs tracking-[0.18em] uppercase text-ivory/85 transition-colors duration-300 hover:text-gold after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}

          <button
            type="button"
            onClick={toggleLang}
            className="ml-2 inline-flex items-center gap-2 border border-gold/45 bg-burgundy/60 px-3.5 py-1.5 font-sans text-xs tracking-[0.14em] uppercase text-gold transition-all duration-300 hover:border-gold hover:bg-gold hover:text-burgundy-deep cursor-pointer"
            aria-label={lang === "en" ? "Switch to Hindi" : "Switch to English"}
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{t.nav.toggleLabel}</span>
          </button>
        </nav>

        {/* Mobile Actions */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-1.5 border border-gold/45 bg-burgundy/70 px-2.5 py-1.5 font-sans text-[11px] tracking-[0.12em] uppercase text-gold cursor-pointer"
          >
            <Globe className="h-3 w-3" />
            <span>{t.nav.toggleLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 text-ivory hover:text-gold transition-colors cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Smooth Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden border-t border-gold/20 bg-burgundy-deep/98 backdrop-blur-lg"
          >
            <nav className="mx-auto flex max-w-7xl flex-col px-6 py-6 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="border-b border-gold/10 pb-3 font-sans text-xs tracking-[0.22em] uppercase text-ivory/90 transition-colors hover:text-gold"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
