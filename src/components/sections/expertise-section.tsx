"use client";

import { ArrowRight, DoorOpen, FileCheck2, Landmark, MapPin, MessagesSquare } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cn } from "cn";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { expertise } from "@/lib/content";

const icons = {
  doorstep: DoorOpen,
  guidance: MessagesSquare,
  institutions: Landmark,
  processing: FileCheck2,
  local: MapPin,
};

export function ExpertiseSection() {
  const [active, setActive] = useState(0);

  return (
    <section id="expertise" className="bg-mist py-24 lg:py-36">
      <div className="shell grid gap-x-20 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <Eyebrow>Our expertise</Eyebrow>
              <h2 className="display-lg mt-3">What we bring to every customer</h2>
              <Link href="/services" className={cn(buttonVariants({ size: "xl", variant: "gold" }), "group mt-7")}>
                Explore our services
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </Link>
            </Reveal>
            <Reveal variant="mask" className="mt-10">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-line lg:aspect-auto lg:h-[min(34rem,54svh)]">
                {expertise.map((item, i) => (
                  <motion.div
                    key={item.title}
                    className="absolute inset-0"
                    initial={false}
                    animate={{ opacity: active === i ? 1 : 0, scale: active === i ? 1 : 1.07 }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    aria-hidden={active !== i}
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1024px) 38vw, 92vw"
                      className="object-cover"
                    />
                  </motion.div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <ul className="lg:col-span-7 lg:pt-4">
          {expertise.map((item, i) => {
            const Icon = icons[item.icon];
            const on = active === i;
            return (
              <motion.li
                key={item.title}
                onHoverStart={() => setActive(i)}
                onViewportEnter={() => setActive(i)}
                viewport={{ margin: "-48% 0px -48% 0px" }}
                className="relative border-t border-navy/15 last:border-b"
              >
                <motion.span
                  aria-hidden
                  className="absolute inset-x-0 -top-px h-0.5 origin-left bg-gold"
                  initial={false}
                  animate={{ scaleX: on ? 1 : 0 }}
                />
                <div className="grid grid-cols-[3rem_1fr] gap-x-5 py-9 lg:grid-cols-[4rem_1fr] lg:py-11">
                  <Icon
                    strokeWidth={1.5}
                    className={cn(
                      "mt-1 size-8 transition-colors duration-500 lg:size-9",
                      on ? "text-[#b97506]" : "text-navy/55",
                    )}
                    aria-hidden
                  />
                  <div
                    className={cn(
                      "transition-transform duration-500 motion-reduce:transform-none",
                      on && "lg:translate-x-2",
                    )}
                  >
                    <h3 className="text-2xl font-semibold tracking-tight lg:text-[2rem] lg:leading-tight">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-lg leading-relaxed text-slate-ink">{item.body}</p>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
