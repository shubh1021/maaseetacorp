"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ChevronDown, Clock, Globe2, Languages, UserCheck } from "lucide-react";
import {
  AnimatedGoldLine,
  EASE_CINEMA,
  cinemaContainerVariants,
  cinemaTitleVariants,
} from "./Ornaments";
import { useLanguage } from "./LanguageContext";

export function Guidelines() {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const processRef = useRef<HTMLDivElement>(null);
  const processInView = useInView(processRef, { once: true, amount: 0.2 });
  const guidelinesRef = useRef<HTMLDivElement>(null);
  const guidelinesInView = useInView(guidelinesRef, { once: true, amount: 0.2 });

  const guidelineIcons = [UserCheck, Clock, Globe2, Languages];

  return (
    <>
      {/* SECTION 5: AUDITION PROCESS — Warm Ivory Exhibition Band */}
      <section className="relative bg-ivory text-burgundy-deep py-24 sm:py-32 border-t border-gold/30">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: EASE_CINEMA }}
            className="max-w-3xl"
          >
            <span className="font-sans text-xs tracking-[0.3em] uppercase text-burgundy/80">
              {t.process.eyebrow}
            </span>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal text-burgundy-deep">
              {t.process.heading}
            </h2>
            <p className="mt-4 font-serif text-xl text-walnut/90 leading-relaxed">
              {t.process.subheading}
            </p>
          </motion.div>

          <motion.div
            ref={processRef}
            variants={prefersReduced ? undefined : cinemaContainerVariants}
            initial={prefersReduced ? false : "hidden"}
            animate={processInView ? "visible" : undefined}
            className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10"
          >
            {t.process.stages.map((stage) => (
              <motion.div
                key={stage.number}
                variants={prefersReduced ? undefined : cinemaTitleVariants}
                className="relative border-t-2 border-burgundy/35 pt-7 flex flex-col"
              >
                <span className="font-serif text-4xl sm:text-5xl font-light text-gold-muted">
                  {stage.number}
                </span>
                <h3 className="mt-4 font-serif text-2xl sm:text-3xl font-medium text-burgundy-deep">
                  {stage.title}
                </h3>
                <p className="mt-3 font-serif text-lg leading-relaxed text-walnut">
                  {stage.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION 6: AUDITION GUIDELINES — Dark Walnut Architectural Band */}
      <section
        id="guidelines"
        className="relative bg-walnut py-24 sm:py-32 border-t border-gold/25"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-4 mb-12 sm:mb-16">
            <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold">
              {t.guidelines.eyebrow}
            </span>
            <AnimatedGoldLine />
          </div>

          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: EASE_CINEMA }}
            className="max-w-3xl mb-14"
          >
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-ivory">
              {t.guidelines.heading}
            </h2>
            <p className="mt-4 font-serif text-xl text-sandstone leading-relaxed">
              {t.guidelines.subheading}
            </p>
          </motion.div>

          <motion.div
            ref={guidelinesRef}
            variants={prefersReduced ? undefined : cinemaContainerVariants}
            initial={prefersReduced ? false : "hidden"}
            animate={guidelinesInView ? "visible" : undefined}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {t.guidelines.items.map((item, idx) => {
              const Icon = guidelineIcons[idx] ?? Globe2;
              return (
                <motion.div
                  key={item.title}
                  variants={prefersReduced ? undefined : cinemaTitleVariants}
                  className="border border-gold/30 bg-walnut-deep/75 p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-sans text-[10px] tracking-[0.26em] uppercase text-gold/85">
                        {item.title}
                      </span>
                      <Icon className="h-5 w-5 text-gold/85" strokeWidth={1.5} />
                    </div>
                    <h3 className="mt-5 font-serif text-2xl sm:text-3xl text-ivory">
                      {item.rule}
                    </h3>
                  </div>
                  <p className="mt-4 pt-4 border-t border-gold/15 font-serif text-base sm:text-lg leading-relaxed text-sandstone/90">
                    {item.detail}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

          <p className="mt-10 text-center font-serif italic text-lg text-gold/90">
            {t.guidelines.reviewNote}
          </p>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section
        id="faq"
        className="relative bg-walnut-deep py-20 sm:py-28 border-t border-gold/15"
      >
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="text-center mb-12">
            <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold">
              {t.faq.eyebrow}
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-normal text-ivory">
              {t.faq.heading}
            </h2>
          </div>

          <div className="divide-y divide-gold/20 border-y border-gold/20">
            {t.faq.items.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif text-xl sm:text-2xl text-ivory group-hover:text-gold transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-gold transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE_CINEMA }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pr-8 font-serif text-lg leading-relaxed text-sandstone/90">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
