import { ArrowRight, BadgeCheck, Handshake, MapPin, Scale, Timer, UserRoundCheck } from "lucide-react";
import Link from "next/link";
import { cn } from "cn";
import { CountUp } from "@/components/motion/count-up";
import { buttonVariants } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { Reveal } from "@/components/motion/reveal";
import { values } from "@/lib/content";
import { branchCount } from "@/lib/site";

const icons = [BadgeCheck, UserRoundCheck, Scale, Timer, Handshake];

export function WhySVLSection() {
  const [lead, ...rest] = values;
  const LeadIcon = icons[0];

  return (
    <section aria-labelledby="why-title" className="py-24 lg:py-36">
      <div className="shell grid gap-x-16 gap-y-14 lg:grid-cols-12">
        <Reveal variant="mask" className="lg:col-span-5">
          <figure className="relative h-full overflow-hidden rounded-2xl">
            <ParallaxImage
              src="/images/fort.jpg"
              alt="Amber Fort, Rajasthan, above golden water"
              sizes="(min-width: 1024px) 38vw, 92vw"
              className="aspect-[4/5] h-full w-full sm:aspect-[16/11] lg:aspect-auto lg:min-h-[44rem]"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-linear-to-t from-navy-deep via-navy-deep/60 via-30% to-transparent to-65%"
            />
            <figcaption className="absolute inset-x-0 bottom-0 p-7 text-white lg:p-10">
              <p className="font-heading text-8xl leading-none font-bold tracking-[-0.05em]">
                <CountUp value={branchCount} />
              </p>
              <p className="mt-3 max-w-xs text-lg leading-snug">
                branch locations across Hanumangarh and Alwar districts
              </p>
            </figcaption>
          </figure>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <Eyebrow>Why SVL</Eyebrow>
            <h2 id="why-title" className="display-lg mt-3">
              Why choose SVL
            </h2>
          </Reveal>
          <Reveal className="mt-12 rounded-2xl bg-gold p-8 text-navy-deep lg:p-11">
            <LeadIcon className="size-10" strokeWidth={1.5} aria-hidden />
            <h3 className="mt-8 text-3xl font-bold tracking-tight lg:text-[2.5rem] lg:leading-tight">
              {lead.title}
            </h3>
            <p className="mt-3 max-w-md text-lg leading-relaxed">{lead.body}</p>
          </Reveal>
          <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {rest.map((v, i) => {
              const Icon = icons[i + 1];
              return (
                <Reveal key={v.title} delay={(i % 2) * 0.08}>
                  <Icon className="size-7 text-[#b97506]" strokeWidth={1.6} aria-hidden />
                  <h3 className="mt-4 text-xl font-semibold tracking-tight">{v.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-ink">{v.body}</p>
                </Reveal>
              );
            })}
          </div>
          <Reveal className="mt-12 flex flex-wrap gap-3">
            <Link href="/contact" className={cn(buttonVariants({ size: "xl", variant: "gold" }), "group")}>
              Talk to our team
              <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </Link>
            <Link
              href="/about#branches"
              className={cn(buttonVariants({ size: "xl", variant: "outline" }), "border-navy/25")}
            >
              <MapPin aria-hidden /> Find a branch
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
