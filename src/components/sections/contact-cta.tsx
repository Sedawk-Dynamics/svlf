"use client";

import { ArrowRight, Phone } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { cn } from "cn";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";

const PETAL = "M0 0 C-228 -180 -264 -520 0 -956 C264 -520 228 -180 0 0Z";

export function ContactCTA() {
  const reduced = useReducedMotion();
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-navy text-white">
      {/* The lotus as line work, opening as the section arrives */}
      <svg
        aria-hidden
        viewBox="-1000 -1000 2000 1000"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 size-full"
        fill="none"
      >
        {[0, 18, -18, 36, -36, 54, -54, 72, -72].map((angle, i) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <motion.path
              d={PETAL}
              stroke="#f0ae19"
              strokeWidth={2}
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.4 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={reduced ? { duration: 0 } : { duration: 2.4, delay: i * 0.07, ease: [0.3, 0, 0.1, 1] }}
            />
          </g>
        ))}
      </svg>
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(55%_65%_at_50%_48%,var(--color-navy)_40%,transparent)]"
      />

      <Reveal className="shell relative py-28 text-center lg:py-44">
        <h2
          id="cta-title"
          className="mx-auto max-w-5xl text-[clamp(2.375rem,5.8vw,5rem)] leading-[1.04] font-bold tracking-[-0.04em]"
        >
          Let’s Build Smarter Financial Outcomes Together.
        </h2>
        <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-white/80">
          Tell us what you are working towards. Our team will listen and talk you through the next step.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/contact" className={cn(buttonVariants({ size: "xl", variant: "gold" }), "group")}>
            Contact Us
            <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <a href={site.phoneHref} className={buttonVariants({ size: "xl", variant: "onDark" })}>
            <Phone /> {site.phone}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
