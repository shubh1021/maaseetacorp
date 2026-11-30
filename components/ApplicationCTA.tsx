"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import { AnimatedGoldLine } from "./Ornaments";
import { useLanguage } from "./LanguageContext";

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const;

export function ApplicationCTA() {
  const { lang, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  const [formOpen, setFormOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState("");
  const [country, setCountry] = useState("");
  const [email, setEmail] = useState("");
  const [language, setLanguage] = useState("English");
  const [videoUrl, setVideoUrl] = useState("");
  const [notes, setNotes] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim() || !age.trim() || !country.trim() || !email.trim() || !videoUrl.trim() || !confirmed) {
      setError(t.application.errors.required);
      return;
    }

    const numericAge = Number(age);
    if (Number.isNaN(numericAge) || numericAge < 18) {
      setError(t.application.errors.underAge);
      return;
    }

    if (!email.includes("@")) {
      setError(t.application.errors.invalidEmail);
      return;
    }

    setSubmitted(true);
  };

  const resetForm = () => {
    setFullName("");
    setAge("");
    setCountry("");
    setEmail("");
    setLanguage("English");
    setVideoUrl("");
    setNotes("");
    setConfirmed(false);
    setError(null);
    setSubmitted(false);
  };

  return (
    <section
      id="apply"
      className="relative bg-burgundy-deep py-28 sm:py-36 border-t border-gold/25 overflow-hidden"
    >
      {/* Dramatic Full-Width Cinematic Archway Background */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/cta-archway.svg"
          alt="Ancient Indian temple archway opening onto golden sunrise"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-burgundy-deep/85 via-burgundy-deep/55 to-burgundy-deep/95" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8 text-center">
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.95, ease: EASE_CINEMA }}
        >
          <span className="font-sans text-xs tracking-[0.34em] uppercase text-gold">
            {t.cta.eyebrow}
          </span>

          <h2 className="mt-5 font-serif text-4xl sm:text-6xl md:text-7xl font-light tracking-[0.06em] text-ivory">
            {t.cta.heading}
          </h2>

          <p
            className={
              lang === "hi"
                ? "mt-5 font-devanagari text-3xl sm:text-4xl text-gold font-medium"
                : "mt-5 font-sans text-sm sm:text-base tracking-[0.3em] uppercase text-gold font-medium"
            }
          >
            {t.cta.huntTitle}
          </p>

          <p className="mt-3 font-serif text-xl sm:text-2xl italic text-sandstone">
            {t.cta.subheading}
          </p>

          <AnimatedGoldLine className="my-9 max-w-md mx-auto" />

          {!formOpen && (
            <motion.button
              type="button"
              onClick={() => setFormOpen(true)}
              whileHover={prefersReduced ? undefined : { scale: 1.02 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className="group inline-flex items-center justify-center gap-3 bg-gold px-9 py-4 font-sans text-xs font-semibold tracking-[0.24em] uppercase text-burgundy-deep transition-colors duration-300 hover:bg-ivory shadow-2xl shadow-black/50 cursor-pointer"
            >
              <span>{t.cta.button}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>
          )}
        </motion.div>

        {/* Expandable Official Audition Form */}
        <AnimatePresence>
          {formOpen && (
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.5, ease: EASE_CINEMA }}
              className="mt-10 mx-auto max-w-2xl border border-gold/40 bg-burgundy-deep/95 backdrop-blur-md p-6 sm:p-10 text-left shadow-2xl shadow-black/70"
            >
              <div className="flex items-start justify-between gap-4 border-b border-gold/20 pb-5 mb-7">
                <div>
                  <span className="font-sans text-[10px] tracking-[0.28em] uppercase text-gold">
                    {t.application.eyebrow}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-ivory">
                    {t.application.heading}
                  </h3>
                  <p className="mt-1 font-serif text-base text-sandstone/90">
                    {t.application.subheading}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="p-1.5 text-sandstone hover:text-gold transition-colors cursor-pointer"
                  aria-label="Close application form"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {submitted ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-gold" strokeWidth={1.5} />
                  <h4 className="mt-4 font-serif text-3xl text-ivory">
                    {t.application.successTitle}
                  </h4>
                  <p className="mt-3 font-serif text-lg text-sandstone max-w-md mx-auto leading-relaxed">
                    {t.application.successMessage}
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-7 border border-gold/50 px-6 py-2.5 font-sans text-xs tracking-[0.2em] uppercase text-gold hover:bg-gold hover:text-burgundy-deep transition-colors cursor-pointer"
                  >
                    {t.application.submitAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {error && (
                    <div className="border border-red-400/50 bg-red-950/50 px-4 py-3 font-sans text-xs text-ivory">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-sans text-[11px] tracking-[0.18em] uppercase text-gold mb-2">
                        {t.application.fields.fullName} *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={t.application.fields.fullNamePlaceholder}
                        className="w-full border border-gold/30 bg-walnut-deep/80 px-4 py-3 font-serif text-lg text-ivory placeholder:text-sandstone/40 focus:border-gold focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-sans text-[11px] tracking-[0.18em] uppercase text-gold mb-2">
                        {t.application.fields.age} *
                      </label>
                      <input
                        type="number"
                        min={18}
                        required
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        placeholder="18+"
                        className="w-full border border-gold/30 bg-walnut-deep/80 px-4 py-3 font-serif text-lg text-ivory placeholder:text-sandstone/40 focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-sans text-[11px] tracking-[0.18em] uppercase text-gold mb-2">
                        {t.application.fields.country} *
                      </label>
                      <input
                        type="text"
                        required
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder={t.application.fields.countryPlaceholder}
                        className="w-full border border-gold/30 bg-walnut-deep/80 px-4 py-3 font-serif text-lg text-ivory placeholder:text-sandstone/40 focus:border-gold focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-sans text-[11px] tracking-[0.18em] uppercase text-gold mb-2">
                        {t.application.fields.email} *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.application.fields.emailPlaceholder}
                        className="w-full border border-gold/30 bg-walnut-deep/80 px-4 py-3 font-serif text-lg text-ivory placeholder:text-sandstone/40 focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-sans text-[11px] tracking-[0.18em] uppercase text-gold mb-2">
                        {t.application.fields.language} *
                      </label>
                      <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="w-full border border-gold/30 bg-walnut-deep/80 px-4 py-3 font-serif text-lg text-ivory focus:border-gold focus:outline-none"
                      >
                        {t.application.fields.languageOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-sans text-[11px] tracking-[0.18em] uppercase text-gold mb-2">
                        {t.application.fields.videoUrl} *
                      </label>
                      <input
                        type="url"
                        required
                        value={videoUrl}
                        onChange={(e) => setVideoUrl(e.target.value)}
                        placeholder={t.application.fields.videoUrlPlaceholder}
                        className="w-full border border-gold/30 bg-walnut-deep/80 px-4 py-3 font-serif text-lg text-ivory placeholder:text-sandstone/40 focus:border-gold focus:outline-none"
                      />
                      <p className="mt-1 font-sans text-[11px] text-sandstone/75">
                        {t.application.fields.videoDurationNote}
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="block font-sans text-[11px] tracking-[0.18em] uppercase text-gold mb-2">
                      {t.application.fields.notes}
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.application.fields.notesPlaceholder}
                      className="w-full border border-gold/30 bg-walnut-deep/80 px-4 py-3 font-serif text-lg text-ivory placeholder:text-sandstone/40 focus:border-gold focus:outline-none"
                    />
                  </div>

                  <label className="flex items-start gap-3 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={confirmed}
                      onChange={(e) => setConfirmed(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-[#D7B46B] shrink-0"
                    />
                    <span className="font-serif text-base text-sandstone leading-snug">
                      {t.application.fields.confirmAge}
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="w-full bg-gold px-6 py-4 font-sans text-xs font-semibold tracking-[0.24em] uppercase text-burgundy-deep transition-colors hover:bg-ivory cursor-pointer"
                  >
                    {t.application.fields.submit}
                  </button>
                </form>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
