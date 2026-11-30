"use client";

import React from "react";
import { CampaignEmblem } from "./Ornaments";
import { useLanguage } from "./LanguageContext";

export function Footer() {
  const { lang, t } = useLanguage();

  return (
    <footer className="bg-burgundy border-t border-gold/25 py-16 text-ivory">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start pb-12 border-b border-gold/20">
          {/* Campaign Identity */}
          <div className="md:col-span-6 flex items-start gap-4">
            <CampaignEmblem className="h-12 w-12 shrink-0" />
            <div>
              <p
                className={
                  lang === "hi"
                    ? "font-devanagari text-2xl text-gold font-medium"
                    : "font-sans text-sm tracking-[0.28em] uppercase text-gold font-medium"
                }
              >
                {t.footer.campaignName}
              </p>
              <p className="mt-4 max-w-md font-serif text-lg text-sandstone/90 leading-relaxed">
                {t.footer.tagline}
              </p>
            </div>
          </div>

          {/* Presenting Organisations (Text-only, no fabricated official logos) */}
          <div className="md:col-span-6 md:text-right">
            <span className="font-sans text-[10px] tracking-[0.28em] uppercase text-gold/85">
              {t.footer.presentedBy}
            </span>
            <p className="mt-3 font-serif text-2xl text-ivory">
              {t.footer.org1}
            </p>
            <p className="mt-1 font-serif text-2xl text-ivory">
              {t.footer.org2}
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="font-sans text-[11px] tracking-[0.18em] uppercase text-sandstone/80">
            {t.footer.copyright}
          </p>
          <p
            className={
              lang === "hi"
                ? "font-devanagari text-sm text-gold/85"
                : "font-sans text-[11px] tracking-[0.2em] uppercase text-gold/80"
            }
          >
            {t.footer.campaignName}
          </p>
        </div>
      </div>
    </footer>
  );
}
