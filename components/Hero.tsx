"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowRight, Play } from "lucide-react";
import {
  EASE_CINEMA,
  FloatingPetals,
  cinemaContainerVariants,
  cinemaTitleVariants,
} from "./Ornaments";
import { useLanguage } from "./LanguageContext";

export function Hero() {
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Multi-layer parallax speeds
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const fgY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-burgundy-deep flex flex-col justify-between pt-28 pb-8 sm:pt-32 sm:pb-10"
    >
      {/* Layer 1: Background Palace & Golden Sunrise (slowest parallax) */}
      <motion.div
        style={prefersReduced ? undefined : { y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <Image
          src="/images/hero-mithila.svg"
          alt="Ancient Mithila palace and temple at golden sunrise with lotus pond"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-burgundy-deep/90 via-burgundy-deep/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep via-transparent to-burgundy-deep/50" />
        <div className="film-grain absolute inset-0 opacity-60" />
      </motion.div>

      {/* Layer 2: Volumetric Morning Glow (mid-speed parallax) */}
      <motion.div
        style={prefersReduced ? undefined : { y: glowY }}
        className="pointer-events-none absolute inset-0 z-[2] will-change-transform"
        aria-hidden="true"
      >
        <div
          className="absolute right-[15%] top-[22%] h-[420px] w-[420px] rounded-full opacity-25 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(243,232,210,0.55) 0%, rgba(215,180,107,0.2) 45%, transparent 75%)",
          }}
        />
      </motion.div>

      {/* Layer 3: Foreground Flowering Vines & Lotus Pond Depth Silhouette (fastest parallax) */}
      <motion.div
        style={prefersReduced ? undefined : { y: fgY }}
        className="pointer-events-none absolute inset-0 z-[5] will-change-transform"
        aria-hidden="true"
      >
        {/* Subtle foreground hanging vines at top-right */}
        <svg
          viewBox="0 0 400 320"
          fill="none"
          className="absolute top-0 right-0 w-56 sm:w-80 opacity-45"
        >
          <path
            d="M400 0C340 60 315 140 325 245"
            stroke="#1A090A"
            strokeWidth="4"
          />
          <path
            d="M340 0C295 55 275 115 280 190"
            stroke="#1A090A"
            strokeWidth="2.5"
          />
          <circle cx="322" cy="180" r="4" fill="#D7B46B" fillOpacity="0.5" />
          <circle cx="282" cy="145" r="3.5" fill="#E8B8A8" fillOpacity="0.5" />
        </svg>
        {/* Bottom lotus pond mist edge */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-burgundy-deep via-burgundy-deep/60 to-transparent" />
      </motion.div>

      {/* Floating Lotus Petals (z-10, behind interactive typography z-20) */}
      <FloatingPetals />

      {/* Layer 4: Central Film Title Sequence */}
      <motion.div
        style={prefersReduced ? undefined : { y: textY, opacity: textOpacity }}
        className="relative z-20 mx-auto my-auto w-full max-w-7xl px-5 sm:px-8 py-8 will-change-transform"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={lang}
            variants={prefersReduced ? undefined : cinemaContainerVariants}
            initial={false}
            animate="visible"
            exit={prefersReduced ? undefined : { opacity: 0, transition: { duration: 0.2 } }}
            className="max-w-2xl"
          >
            {/* Presenting Credits */}
            <motion.p
              variants={prefersReduced ? undefined : cinemaTitleVariants}
              className="font-sans text-[10px] sm:text-xs tracking-[0.16em] sm:tracking-[0.28em] uppercase text-gold/95 mb-5 sm:mb-6"
            >
              {t.hero.presenting}
            </motion.p>

            {/* Main Display Title (Blur + Opacity + Vertical Cinema Reveal) */}
            <motion.h1
              variants={prefersReduced ? undefined : cinemaTitleVariants}
              className={
                lang === "hi"
                  ? "font-devanagari text-5xl sm:text-7xl md:text-8xl font-medium text-gold tracking-wide leading-[1.05]"
                  : "font-serif text-5xl sm:text-7xl md:text-8xl font-light tracking-[0.12em] uppercase text-ivory leading-[0.95]"
              }
            >
              {t.hero.title}
            </motion.h1>

            {/* WEB SERIES Tag */}
            <motion.div
              variants={prefersReduced ? undefined : cinemaTitleVariants}
              className="mt-5 inline-flex items-center gap-3"
            >
              <span className="h-px w-8 bg-gold/70" />
              <span className="font-sans text-xs tracking-[0.38em] uppercase text-sandstone">
                {t.hero.seriesTag}
              </span>
              <span className="h-px w-8 bg-gold/70" />
            </motion.div>

            {/* Talent Hunt Lockup */}
            <motion.div
              variants={prefersReduced ? undefined : cinemaTitleVariants}
              className="mt-7 border-l-2 border-gold/70 pl-5 py-1"
            >
              <p
                className={
                  lang === "hi"
                    ? "font-devanagari text-2xl sm:text-3xl font-normal text-ivory/95"
                    : "font-sans text-xs sm:text-sm tracking-[0.28em] uppercase text-gold"
                }
              >
                {t.hero.huntTitle}
              </p>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              variants={prefersReduced ? undefined : cinemaTitleVariants}
              className="mt-6 max-w-xl font-serif text-lg sm:text-xl md:text-2xl font-normal leading-relaxed text-ivory/90"
            >
              {t.hero.subtitle}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              variants={prefersReduced ? undefined : cinemaTitleVariants}
              className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <motion.a
                href="#apply"
                whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                className="group inline-flex items-center justify-center gap-3 bg-gold px-7 py-4 font-sans text-xs font-semibold tracking-[0.22em] uppercase text-burgundy-deep transition-colors duration-300 hover:bg-ivory shadow-lg shadow-black/30"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.a>

              <motion.a
                href="#vision"
                whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                className="inline-flex items-center justify-center gap-3 border border-gold/55 bg-burgundy-deep/60 backdrop-blur-sm px-7 py-4 font-sans text-xs font-medium tracking-[0.22em] uppercase text-ivory transition-colors duration-300 hover:border-gold hover:text-gold"
              >
                <Play className="h-3.5 w-3.5 text-gold" />
                <span>{t.hero.secondaryCta}</span>
              </motion.a>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Bottom Five Campaign Facts Bar */}
      <motion.div
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE_CINEMA }}
        className="relative z-20 mx-auto mt-10 w-full max-w-7xl px-5 sm:px-8"
      >
        <div className="border-t border-gold/30 pt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 sm:gap-6">
          {t.hero.facts.map((fact, idx) => (
            <div
              key={fact.label}
              className={`flex flex-col ${
                idx === 4 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <span className="font-sans text-[10px] tracking-[0.24em] uppercase text-gold/80">
                {fact.label}
              </span>
              <span className="mt-1 font-serif text-base sm:text-lg text-ivory/95">
                {fact.detail}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
