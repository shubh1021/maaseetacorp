"use client";

import React, { useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "motion/react";

export const EASE_CINEMA = [0.22, 1, 0.36, 1] as const;

/**
 * Custom Maa Seeta Ki Khoj Emblem:
 * Mithila cusped arch cradling a stylized lotus blossom and dawn rays,
 * with SVG pathLength draw-in on mount.
 */
export function CampaignEmblem({
  className = "w-10 h-10",
  animateOnMount = false,
}: {
  className?: string;
  animateOnMount?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const shouldAnimate = animateOnMount && !prefersReduced;

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Mithila Arch */}
      <motion.path
        d="M10 54V28C10 18 20 10 32 6C44 10 54 18 54 28V54"
        stroke="#D7B46B"
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: EASE_CINEMA }}
      />
      <motion.path
        d="M15 54V30C15 22 22.5 15 32 12C41.5 15 49 22 49 30V54"
        stroke="#D7B46B"
        strokeWidth="0.75"
        strokeOpacity="0.55"
        initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 0.55 }}
        transition={{ duration: 1.1, delay: 0.15, ease: EASE_CINEMA }}
      />
      {/* Dawn Halo */}
      <motion.circle
        cx="32"
        cy="27"
        r="6"
        stroke="#F3E8D2"
        strokeWidth="1"
        strokeOpacity="0.7"
        initial={shouldAnimate ? { scale: 0.6, opacity: 0 } : false}
        animate={{ scale: 1, opacity: 0.7 }}
        transition={{ duration: 0.8, delay: 0.3, ease: EASE_CINEMA }}
      />
      {/* Stylized Lotus */}
      <g>
        <path d="M32 46C28 38 29 31 32 27C35 31 36 38 32 46Z" fill="#D7B46B" />
        <path
          d="M32 46C24 41 21 34 23 29C27 32 30 39 32 46Z"
          fill="#D7B46B"
          fillOpacity="0.75"
        />
        <path
          d="M32 46C40 41 43 34 41 29C37 32 34 39 32 46Z"
          fill="#D7B46B"
          fillOpacity="0.75"
        />
        <path
          d="M32 46C20 44 16 39 17 35C22 36 27 41 32 46Z"
          fill="#D7B46B"
          fillOpacity="0.45"
        />
        <path
          d="M32 46C44 44 48 39 47 35C42 36 37 41 32 46Z"
          fill="#D7B46B"
          fillOpacity="0.45"
        />
      </g>
      {/* Base Horizon Line */}
      <motion.line
        x1="8"
        y1="54"
        x2="56"
        y2="54"
        stroke="#D7B46B"
        strokeWidth="1.2"
        initial={shouldAnimate ? { pathLength: 0 } : false}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: EASE_CINEMA }}
      />
    </svg>
  );
}

/**
 * Animated ornamental gold divider line with central lotus-diamond motif.
 */
export function AnimatedGoldLine({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();

  return (
    <div
      ref={ref}
      className={`flex items-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { scaleX: 0, opacity: 0 }}
        animate={inView ? { scaleX: 1, opacity: 1 } : undefined}
        transition={{ duration: 1.0, ease: EASE_CINEMA }}
        style={{ originX: 1 }}
        className="h-px flex-1 bg-gradient-to-l from-gold/85 to-transparent"
      />
      <motion.svg
        width="22"
        height="22"
        viewBox="0 0 22 22"
        fill="none"
        className="shrink-0"
      >
        <motion.path
          d="M11 2L20 11L11 20L2 11L11 2Z"
          stroke="#D7B46B"
          strokeWidth="1"
          initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0, opacity: 0 }}
          animate={inView ? { pathLength: 1, opacity: 1 } : undefined}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE_CINEMA }}
        />
        <motion.path
          d="M11 6C12.5 8.5 13 11 11 15C9 11 9.5 8.5 11 6Z"
          fill="#D7B46B"
          initial={prefersReduced ? { scale: 1 } : { scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 0.9 } : undefined}
          transition={{ duration: 0.6, delay: 0.35, ease: EASE_CINEMA }}
          style={{ transformOrigin: "11px 11px" }}
        />
      </motion.svg>
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { scaleX: 0, opacity: 0 }}
        animate={inView ? { scaleX: 1, opacity: 1 } : undefined}
        transition={{ duration: 1.0, ease: EASE_CINEMA }}
        style={{ originX: 0 }}
        className="h-px flex-1 bg-gradient-to-r from-gold/85 to-transparent"
      />
    </div>
  );
}

/**
 * Animated Indian architectural corner filigree using SVG pathLength.
 */
export function MithilaCornerFiligree({
  position,
  inView = true,
  delay = 0.2,
}: {
  position: "tl" | "tr" | "bl" | "br";
  inView?: boolean;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();

  const rotation = {
    tl: "rotate-0",
    tr: "rotate-90",
    br: "rotate-180",
    bl: "-rotate-90",
  }[position];

  const placement = {
    tl: "top-3 left-3",
    tr: "top-3 right-3",
    br: "bottom-3 right-3",
    bl: "bottom-3 left-3",
  }[position];

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={`pointer-events-none absolute w-8 h-8 text-gold/80 ${placement} ${rotation}`}
      aria-hidden="true"
    >
      <motion.path
        d="M1 35V12C1 5.925 5.925 1 12 1H35"
        stroke="currentColor"
        strokeWidth="1.2"
        initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0, opacity: 0 }}
        animate={inView ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.9, delay, ease: EASE_CINEMA }}
      />
      <motion.path
        d="M6 35V14C6 9.582 9.582 6 14 6H35"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeOpacity="0.55"
        initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0, opacity: 0 }}
        animate={inView ? { pathLength: 1, opacity: 0.55 } : undefined}
        transition={{ duration: 0.9, delay: delay + 0.12, ease: EASE_CINEMA }}
      />
      <motion.circle
        cx="10"
        cy="10"
        r="1.5"
        fill="currentColor"
        initial={prefersReduced ? { scale: 1 } : { scale: 0 }}
        animate={inView ? { scale: 1 } : undefined}
        transition={{ duration: 0.4, delay: delay + 0.25 }}
      />
    </svg>
  );
}

/**
 * Scroll-triggered cinematic image mask + subtle zoom + staggered filigree reveal.
 */
export function CinematicImageReveal({
  children,
  caption,
  aspectClass = "aspect-[3/4]",
  frameClassName = "",
}: {
  children: React.ReactNode;
  caption?: string;
  aspectClass?: string;
  frameClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const prefersReduced = useReducedMotion();

  return (
    <div ref={ref} className={`relative ${frameClassName}`}>
      <motion.div
        initial={
          prefersReduced
            ? { opacity: 1 }
            : { clipPath: "inset(14% 0% 14% 0%)", opacity: 0.2 }
        }
        animate={
          inView
            ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
            : undefined
        }
        transition={{ duration: 1.15, ease: EASE_CINEMA }}
        className={`relative ${aspectClass} w-full overflow-hidden border border-gold/30 bg-burgundy-deep shadow-2xl shadow-black/55`}
      >
        <motion.div
          initial={prefersReduced ? { scale: 1 } : { scale: 1.1 }}
          animate={inView ? { scale: 1 } : undefined}
          transition={{ duration: 1.4, ease: EASE_CINEMA }}
          className="relative h-full w-full"
        >
          {children}
        </motion.div>

        <MithilaCornerFiligree position="tl" inView={inView} delay={0.25} />
        <MithilaCornerFiligree position="tr" inView={inView} delay={0.32} />
        <MithilaCornerFiligree position="bl" inView={inView} delay={0.39} />
        <MithilaCornerFiligree position="br" inView={inView} delay={0.46} />

        {caption && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.45, ease: EASE_CINEMA }}
            className="absolute bottom-5 left-6 right-6 z-10"
          >
            <p className="font-sans text-[10px] tracking-[0.24em] uppercase text-gold/95">
              {caption}
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

interface PetalSpec {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  rotateStart: number;
  rotateEnd: number;
  opacityPeak: number;
}

const PETALS: PetalSpec[] = [
  { id: 1, left: "8%", size: 12, duration: 16, delay: 0, driftX: 44, rotateStart: 12, rotateEnd: 155, opacityPeak: 0.55 },
  { id: 2, left: "24%", size: 9, duration: 19, delay: 3.5, driftX: -32, rotateStart: -25, rotateEnd: 115, opacityPeak: 0.4 },
  { id: 3, left: "48%", size: 14, duration: 17, delay: 1.2, driftX: 52, rotateStart: 30, rotateEnd: 195, opacityPeak: 0.5 },
  { id: 4, left: "66%", size: 11, duration: 21, delay: 5, driftX: -40, rotateStart: 0, rotateEnd: 170, opacityPeak: 0.45 },
  { id: 5, left: "81%", size: 13, duration: 18, delay: 2.2, driftX: 34, rotateStart: -15, rotateEnd: 130, opacityPeak: 0.55 },
  { id: 6, left: "92%", size: 10, duration: 22, delay: 6.5, driftX: -46, rotateStart: 20, rotateEnd: 180, opacityPeak: 0.42 },
];

/**
 * Floating lotus petals with organic multi-axis flutter & horizontal drift.
 * Placed behind interactive hero controls (z-10) with pointer-events-none.
 */
export function FloatingPetals() {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return null;

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden z-10"
      aria-hidden="true"
    >
      {PETALS.map((petal) => (
        <motion.div
          key={petal.id}
          style={{ left: petal.left, top: "-6%" }}
          initial={{ y: 0, x: 0, opacity: 0, rotate: petal.rotateStart }}
          animate={{
            y: ["0vh", "110vh"],
            x: [0, petal.driftX, -petal.driftX * 0.45, petal.driftX * 0.7],
            opacity: [0, petal.opacityPeak, petal.opacityPeak * 0.85, 0],
            rotate: [petal.rotateStart, petal.rotateEnd],
            scaleX: [1, 0.65, 1, 0.7, 1],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute will-change-transform"
        >
          <svg
            width={petal.size}
            height={petal.size * 1.45}
            viewBox="0 0 18 26"
            fill="none"
          >
            <defs>
              <linearGradient id={`petalGrad-${petal.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F3E8D2" stopOpacity="0.9" />
                <stop offset="55%" stopColor="#E8B8A8" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#C97B74" stopOpacity="0.65" />
              </linearGradient>
            </defs>
            <path
              d="M9 1C13.5 7 16.5 14 9 25C1.5 14 4.5 7 9 1Z"
              fill={`url(#petalGrad-${petal.id})`}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

/**
 * Shared staggered container & blurred title reveal variants for cinema typography.
 */
export const cinemaContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.02,
    },
  },
};

export const cinemaTitleVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: EASE_CINEMA,
    },
  },
};
