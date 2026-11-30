"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "motion/react";
import {
  AnimatedGoldLine,
  CinematicImageReveal,
  cinemaContainerVariants,
  cinemaTitleVariants,
} from "./Ornaments";
import { useLanguage } from "./LanguageContext";

export function Story() {
  const { lang, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const textRef = useRef<HTMLDivElement>(null);
  const textInView = useInView(textRef, { once: true, amount: 0.25 });

  return (
    <section
      id="vision"
      className="relative bg-walnut-deep py-24 sm:py-32 border-t border-gold/15 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Eyebrow + Animated Gold Line */}
        <div className="flex flex-col gap-4 mb-12 sm:mb-16">
          <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold">
            {t.vision.eyebrow}
          </span>
          <AnimatedGoldLine />
        </div>

        {/* Asymmetrical Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Staggered Editorial Storytelling */}
          <motion.div
            ref={textRef}
            variants={prefersReduced ? undefined : cinemaContainerVariants}
            initial={prefersReduced ? false : "hidden"}
            animate={textInView ? "visible" : undefined}
            className="lg:col-span-7 flex flex-col"
          >
            <motion.h2
              variants={prefersReduced ? undefined : cinemaTitleVariants}
              className={
                lang === "hi"
                  ? "font-devanagari text-3xl sm:text-5xl lg:text-6xl font-medium leading-[1.28] text-gold"
                  : "font-serif text-3xl sm:text-5xl lg:text-6xl font-normal leading-[1.15] text-gold"
              }
            >
              {t.vision.statement}
            </motion.h2>

            <motion.h3
              variants={prefersReduced ? undefined : cinemaTitleVariants}
              className="mt-6 font-serif text-2xl sm:text-3xl lg:text-4xl font-light italic text-ivory tracking-wide"
            >
              {t.vision.heading}
            </motion.h3>

            <motion.div
              variants={prefersReduced ? undefined : cinemaTitleVariants}
              className="mt-8 space-y-5 border-l border-gold/30 pl-6"
            >
              {t.vision.paragraphs.map((para, index) => (
                <p
                  key={index}
                  className="font-serif text-lg sm:text-xl leading-relaxed text-sandstone/90"
                >
                  {para}
                </p>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column: Masked Image Reveal + Subtle Zoom + Animated Filigree */}
          <div className="lg:col-span-5">
            <CinematicImageReveal caption={t.vision.caption}>
              <Image
                src="/images/vision-courtyard.svg"
                alt="Ancient Mithila palace courtyard lit by warm brass diyas"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-walnut-deep/85 via-transparent to-transparent" />
            </CinematicImageReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
