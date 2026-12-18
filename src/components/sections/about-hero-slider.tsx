"use client";

import { MapPin, Sprout } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { branchCount } from "@/lib/site";

const INTERVAL = 5000;

const slides = [
  {
    image: "/images/hawa-mahal.jpg",
    alt: "Street life in front of the Hawa Mahal in Jaipur, Rajasthan",
    place: "Rajasthan",
    title: "Rooted in Rajasthan",
    body: "Our branch teams across Hanumangarh and Alwar know the communities they serve.",
  },
  {
    image: "/images/fort.jpg",
    alt: "Amber Fort, Rajasthan, above golden water",
    place: "Rajasthan",
    title: "Built for the long term",
    body: "We keep supporting customers well after the first conversation.",
  },
];

/** Pointed Rajasthani palace-window (jharokha) arch, in 0–1 units. */
const ARCH =
  "M0,1 L0,0.36 C0,0.21 0.13,0.13 0.3,0.085 C0.42,0.055 0.475,0.03 0.5,0 C0.525,0.03 0.58,0.055 0.7,0.085 C0.87,0.13 1,0.21 1,0.36 L1,1 Z";

/** Gold mandala line work, drawn around the origin. */
function Mandala({ className }: { className?: string }) {
  const ring = (n: number) => Array.from({ length: n }, (_, i) => (360 / n) * i);
  return (
    <svg aria-hidden viewBox="-100 -100 200 200" className={className} fill="none" stroke="currentColor">
      <circle r="97" strokeWidth="0.5" />
      <circle r="93" strokeWidth="0.5" strokeDasharray="1 2.2" />
      {ring(24).map((a) => (
        <path key={`o${a}`} d="M0,-91 C7,-80 7,-68 0,-58 C-7,-68 -7,-80 0,-91Z" transform={`rotate(${a})`} strokeWidth="0.6" />
      ))}
      {ring(48).map((a) => (
        <circle key={`d${a}`} cx="0" cy="-55" r="0.9" fill="currentColor" stroke="none" transform={`rotate(${a})`} />
      ))}
      <circle r="51" strokeWidth="0.6" />
      {ring(16).map((a) => (
        <path
          key={`i${a}`}
          d="M0,-49 C11,-38 11,-26 0,-18 C-11,-26 -11,-38 0,-49Z"
          transform={`rotate(${a + 11.25})`}
          strokeWidth="0.6"
        />
      ))}
      <circle r="16" strokeWidth="0.6" />
      {ring(8).map((a) => (
        <path key={`c${a}`} d="M0,-15 C4,-10 4,-6 0,-3 C-4,-6 -4,-10 0,-15Z" transform={`rotate(${a})`} strokeWidth="0.6" />
      ))}
    </svg>
  );
}

/** Photos of Rajasthan inside a jharokha arch, over a slowly turning mandala. */
export function AboutHeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const slide = slides[index];

  useEffect(() => {
    if (paused || reduced) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => clearTimeout(t);
  }, [index, paused, reduced]);

  return (
    <div
      className="relative mx-auto w-full max-w-[30rem] pt-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <svg aria-hidden width="0" height="0" className="absolute">
        <clipPath id="jharokha" clipPathUnits="objectBoundingBox">
          <path d={ARCH} />
        </clipPath>
      </svg>

      <Mandala className="spin-slow pointer-events-none absolute top-1/2 left-1/2 w-[135%] max-w-none -translate-x-1/2 -translate-y-1/2 text-gold/45" />

      <div className="relative">
        {/* Gold arch offset behind the photo */}
        <div
          aria-hidden
          className="absolute inset-0 translate-x-3 translate-y-3 bg-gradient-to-br from-gold-light to-gold sm:translate-x-4 sm:translate-y-4"
          style={{ clipPath: "url(#jharokha)" }}
        />
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Rajasthan"
          className="relative aspect-[4/5] overflow-hidden bg-navy"
          style={{ clipPath: "url(#jharokha)" }}
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={slide.image}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ opacity: { duration: 1 }, scale: { duration: 6, ease: "linear" } }}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="(min-width: 1024px) 30rem, 90vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/10 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={slide.title}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45 }}
                aria-live="polite"
              >
                <p className="flex items-center gap-1.5 text-xs font-semibold tracking-[0.2em] text-gold-light uppercase">
                  <MapPin aria-hidden className="size-3.5" />
                  {slide.place}
                </p>
                <p className="mt-1.5 font-heading text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {slide.title}
                </p>
                <p className="mt-1.5 hidden max-w-sm leading-relaxed text-white/80 sm:block">{slide.body}</p>
              </motion.div>
            </AnimatePresence>
            <div className="mt-5 flex gap-2">
              {slides.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show slide ${i + 1}: ${s.title}`}
                  aria-current={i === index}
                  className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/25"
                >
                  {i < index && <span className="absolute inset-0 bg-gold" />}
                  {i === index && (
                    <motion.span
                      key={`${index}-${paused}`}
                      className="absolute inset-0 origin-left bg-gold"
                      initial={{ scaleX: paused || reduced ? 1 : 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: paused || reduced ? 0 : INTERVAL / 1000, ease: "linear" }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Floating badges */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.7 }}
        className="absolute top-[30%] -left-3 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_18px_40px_-18px_rgb(12_33_64/0.45)] ring-1 ring-line sm:-left-10"
      >
        <span className="grid size-10 place-items-center rounded-xl bg-gold/15 text-gold-deep">
          <MapPin aria-hidden className="size-5" />
        </span>
        <span>
          <span className="block font-heading text-xl leading-none font-bold">{branchCount} branches</span>
          <span className="text-sm text-slate-ink">across Rajasthan</span>
        </span>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.7 }}
        className="absolute top-[56%] -right-3 hidden items-center gap-2.5 rounded-2xl bg-navy px-4 py-3 text-white shadow-[0_18px_40px_-18px_rgb(12_33_64/0.6)] sm:-right-8 sm:flex"
      >
        <Sprout aria-hidden className="size-5 text-gold-light" />
        <span className="text-sm leading-tight font-medium">
          For farmers, families
          <br />
          and small businesses
        </span>
      </motion.div>
    </div>
  );
}
