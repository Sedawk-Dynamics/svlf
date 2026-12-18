"use client";

import { ArrowRight, Phone } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { useRef } from "react";
import { cn } from "cn";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { approach } from "@/lib/content";
import { site } from "@/lib/site";

/** Each step starts 80px higher than the last, so the path climbs like the arrow in the logo. */
const offsets = ["lg:pt-[240px]", "lg:pt-[160px]", "lg:pt-[80px]", "lg:pt-0"];

export function ApproachSection() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 70%"] });
  const progress = useTransform(scrollYProgress, (v) => (reduced ? 1 : v));
  const across = useTransform(progress, (v) => `inset(-20px ${(1 - v) * 100}% -20px -20px)`);

  return (
    <section id="approach" className="overflow-hidden py-24 lg:py-36">
      <div className="shell">
        <Reveal className="relative z-10 max-w-xl lg:max-w-[46%]">
          <Eyebrow>Our approach</Eyebrow>
          <h2 className="display-lg mt-3">A clear path, with someone beside you</h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-ink">
            We stand between customers and financial institutions, and make the distance between them
            shorter.
          </p>
        </Reveal>

        <div ref={ref} className="relative mt-14 lg:-mt-20">
          {/* Desktop: a line rising through the steps */}
          {[false, true].map((live) => (
            <motion.svg
              key={String(live)}
              aria-hidden
              viewBox="0 0 1000 320"
              preserveAspectRatio="none"
              className="absolute inset-x-0 -top-[72px] hidden h-[320px] w-full overflow-visible lg:block"
              style={live ? { clipPath: across } : undefined}
            >
              <line
                x1="6"
                y1="320"
                x2="1000"
                y2="0"
                vectorEffect="non-scaling-stroke"
                stroke={live ? "#f0ae19" : "#d9e1eb"}
                strokeWidth={live ? 3 : 2}
              />
            </motion.svg>
          ))}
          {/* Mobile and tablet: a vertical line */}
          <div aria-hidden className="absolute top-3 bottom-10 left-[7px] w-0.5 bg-line lg:hidden">
            <motion.div style={{ scaleY: progress }} className="size-full origin-top bg-gold" />
          </div>

          <ol className="relative grid gap-12 lg:grid-cols-4 lg:gap-0">
            {approach.map((step, i) => (
              <li key={step.title} className={offsets[i]}>
                <Reveal delay={i * 0.1} className="grid grid-cols-[1rem_1fr] gap-x-6 lg:block lg:pr-10">
                  <span
                    aria-hidden
                    className="mt-2 block size-4 rounded-full border-[3px] border-white bg-gold ring-2 ring-gold lg:mt-0"
                  />
                  <div className="lg:mt-8">
                    <h3 className="text-2xl font-semibold tracking-tight lg:text-[2rem]">
                      <span className="mr-2 font-medium text-gold-deep">{i + 1}.</span>
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-sm text-lg leading-relaxed text-slate-ink">{step.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-line pt-10 lg:mt-20">
          <p className="font-heading text-xl font-semibold tracking-tight">Ready for step one?</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className={cn(buttonVariants({ size: "xl", variant: "gold" }), "group")}>
              Tell us what you need
              <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </Link>
            <a href={site.phoneHref} className={cn(buttonVariants({ size: "xl", variant: "outline" }), "border-navy/25")}>
              <Phone aria-hidden /> {site.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
