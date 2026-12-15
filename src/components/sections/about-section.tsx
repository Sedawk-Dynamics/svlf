import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "cn";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";

const highlights = [
  { term: "Who we serve", detail: "Individuals, farmers and small businesses" },
  { term: "Who we work with", detail: "Multiple banks and NBFCs" },
  { term: "Where we are", detail: "Nohar, with branches across Hanumangarh and Alwar" },
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-36">
      <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-9">
          <h2 className="display-lg">Finance should feel simple, accessible and reliable for everyone.</h2>
        </Reveal>
        <Reveal variant="mask" className="lg:col-span-7 lg:row-start-2">
          <ParallaxImage
            src="/images/office.jpg"
            alt="Glass-walled meeting rooms along a bright office corridor"
            sizes="(min-width: 1024px) 56vw, 92vw"
            className="aspect-[4/3] rounded-2xl"
          />
        </Reveal>
        <Reveal delay={0.1} className="self-end lg:col-span-5 lg:row-start-2">
          <div className="space-y-5 text-lg leading-relaxed text-slate-ink">
            <p>
              Getting the right financial support can be complicated and slow. We make it smooth by
              connecting customers with the options that suit them, across multiple banks and NBFCs.
            </p>
            <p>
              We build relationships on trust, reliability and consistent support, so the people we serve
              can grow and reach their financial goals.
            </p>
          </div>
          <dl className="mt-9 border-t border-line">
            {highlights.map((h) => (
              <div key={h.term} className="grid gap-x-4 border-b border-line py-4 sm:grid-cols-[10rem_1fr]">
                <dt className="text-slate-ink">{h.term}</dt>
                <dd className="font-medium">{h.detail}</dd>
              </div>
            ))}
          </dl>
          <Link
            href="/about"
            className={cn(buttonVariants({ size: "xl", variant: "outline" }), "group mt-9 border-navy/25")}
          >
            More about us
            <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
