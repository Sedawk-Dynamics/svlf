"use client";

import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { useRef } from "react";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";
import { HeroLotus } from "./hero-lotus";

const lines = ["Financial", "guidance that", "comes to", "your door."];
const ease = [0.16, 1, 0.3, 1] as const;

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 90]);

  return (
    <section
      ref={ref}
      id="home"
      className="relative overflow-hidden bg-[radial-gradient(52rem_40rem_at_82%_40%,rgb(240_174_25/0.17),transparent_70%),linear-gradient(180deg,#fff_30%,var(--color-mist))]"
    >
      <div className="shell grid items-center gap-x-8 gap-y-10 pt-32 pb-16 lg:min-h-svh lg:grid-cols-[1fr_1.02fr] lg:pt-28 lg:pb-14">
        <div>
          <h1 className="text-[clamp(2.75rem,min(6.1vw,11.5vh),5.5rem)] leading-[1.02] font-bold tracking-[-0.045em]">
            {/* One copy of the text, with spaces between lines, so search engines and screen readers read a clean heading. */}
            {lines.map((line, i) => (
              <span key={line} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
                <motion.span
                  data-reveal
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.1 + i * 0.09, ease }}
                >
                  {line}{" "}
                </motion.span>
              </span>
            ))}
          </h1>
          {/* Slides in but stays visible from the first paint: this paragraph is the page's
              Largest Contentful Paint, which would otherwise wait for JavaScript. */}
          <motion.div
            initial={{ y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease }}
          >
            <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-slate-ink lg:text-xl lg:leading-relaxed">
              SVL Finance connects individuals, farmers and small businesses in Hanumangarh, Rajasthan with
              banks and NBFCs for loans and insurance, with clear advice and steady support at every step.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/#about" className={cn(buttonVariants({ size: "xl" }), "group")}>
                Discover SVL
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className={cn(buttonVariants({ size: "xl", variant: "outline" }), "border-navy/25 bg-white/60")}
              >
                Contact Us
              </Link>
            </div>
            <p className="mt-9 text-[0.9375rem] text-slate-ink">
              A brand of {site.legalName}, based in Nohar, Rajasthan.
            </p>
          </motion.div>
        </div>
        <motion.div style={{ y }} className="mx-auto w-full max-w-[34rem] lg:max-w-none">
          <HeroLotus className="h-auto max-h-[78svh] w-full overflow-visible" />
        </motion.div>
      </div>
    </section>
  );
}
