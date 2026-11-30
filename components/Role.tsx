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

export function Role() {
  const { lang, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const textRef = useRef<HTMLDivElement>(null);
  const textInView = useInView(textRef, { once: true, amount: 0.25 });

  return (
    <section
      id="role"
      className="relative bg-burgundy py-24 sm:py-32 border-t border-gold/20 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 mb-12 sm:mb-16">
          <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold">
            {t.role.eyebrow}
          </span>
          <AnimatedGoldLine />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Framed Portrait Study with Masked Image Reveal */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="p-3 border border-gold/35 bg-burgundy-deep/60">
              <CinematicImageReveal caption={t.role.imageCaption}>
                <Image
                  src="/images/role-portrait.svg"
                  alt="Artistic portrait study of Maa Seeta in a Mithila palace jharokha at dawn"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/80 via-transparent to-transparent" />
              </CinematicImageReveal>
            </div>
          </div>

          {/* Right: Staggered Role Typography & Approved Facts */}
          <motion.div
            ref={textRef}
            variants={prefersReduced ? undefined : cinemaContainerVariants}
            initial={prefersReduced ? false : "hidden"}
            animate={textInView ? "visible" : undefined}
            className="lg:col-span-7 order-1 lg:order-2"
          >
            <motion.h2
              variants={prefersReduced ? undefined : cinemaTitleVariants}
              className={
                lang === "hi"
                  ? "font-devanagari text-3xl sm:text-5xl font-medium tracking-wide text-ivory"
                  : "font-serif text-3xl sm:text-5xl font-normal tracking-wide text-ivory"
              }
            >
              {t.role.title}
            </motion.h2>

            <motion.p
              variants={prefersReduced ? undefined : cinemaTitleVariants}
              className="mt-4 font-serif text-xl sm:text-2xl italic text-sandstone"
            >
              {t.role.subtitle}
            </motion.p>

            <motion.div
              variants={prefersReduced ? undefined : cinemaTitleVariants}
              className="mt-8 space-y-5"
            >
              {t.role.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="font-serif text-lg sm:text-xl leading-relaxed text-ivory/90"
                >
                  {para}
                </p>
              ))}
            </motion.div>

            {/* Structured Role Specification Table */}
            <motion.div
              variants={prefersReduced ? undefined : cinemaTitleVariants}
              className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-px bg-gold/25 border border-gold/25"
            >
              {t.role.highlights.map((item) => (
                <div
                  key={item.label}
                  className="bg-burgundy-deep/85 p-5 flex flex-col justify-between"
                >
                  <span className="font-sans text-[10px] tracking-[0.26em] uppercase text-gold/85">
                    {item.label}
                  </span>
                  <span className="mt-2 font-serif text-xl text-ivory">
                    {item.value}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
