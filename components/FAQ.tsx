"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { EASE_CINEMA } from "./Ornaments";
import { useLanguage } from "./LanguageContext";

export function FAQ() {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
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
  );
}
