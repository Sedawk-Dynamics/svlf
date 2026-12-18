import { ArrowRight, Landmark, MapPin, Phone, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "cn";
import { CountUp } from "@/components/motion/count-up";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { branchCount, site } from "@/lib/site";

const highlights = [
  { icon: Users, term: "Who we serve", detail: "Individuals, farmers and small businesses" },
  { icon: Landmark, term: "Who we work with", detail: "Multiple banks, NBFCs and insurers" },
  { icon: MapPin, term: "Where we are", detail: "Nohar, with branches across Hanumangarh and Alwar" },
];

export function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden py-24 lg:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 -left-40 size-[36rem] rounded-full bg-[radial-gradient(circle,rgb(251_215_57/0.22),transparent_65%)]"
      />
      <div className="shell relative grid items-center gap-x-16 gap-y-14 lg:grid-cols-12">
        {/* Photo collage */}
        <Reveal className="relative mx-auto w-full max-w-xl lg:col-span-6 lg:max-w-none">
          <div
            aria-hidden
            className="absolute -top-5 -left-5 h-40 w-40 bg-[radial-gradient(rgb(240_174_25/0.6)_1.4px,transparent_2px)] bg-[size:16px_16px]"
          />
          <div className="relative mr-10 sm:mr-20">
            <ParallaxImage
              src="/images/office.jpg"
              alt="Glass-walled meeting rooms along a bright office corridor"
              sizes="(min-width: 1024px) 40vw, 80vw"
              className="aspect-[4/4.4] rounded-[1.75rem]"
            />
          </div>
          <div className="absolute right-0 -bottom-8 w-[46%] overflow-hidden rounded-2xl border-[6px] border-white shadow-[0_24px_50px_-24px_rgb(12_33_64/0.55)]">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/discussion.jpg"
                alt="Two people talking through a plan beside an open laptop"
                fill
                sizes="(min-width: 1024px) 20vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="absolute top-8 -left-3 rounded-2xl bg-gold px-4 py-3 text-navy-deep shadow-[0_18px_40px_-18px_rgb(143_86_0/0.7)] sm:-left-6 sm:px-5 sm:py-4">
            <p className="font-heading text-3xl leading-none font-bold sm:text-4xl">
              <CountUp value={branchCount} />
            </p>
            <p className="mt-1 text-sm font-semibold">branches in Rajasthan</p>
          </div>
        </Reveal>

        {/* Copy */}
        <Reveal delay={0.1} className="lg:col-span-6">
          <Eyebrow>About SVL Finance</Eyebrow>
          <h2 className="display-lg mt-4">
            Finance should feel <span className="marker">simple</span>, accessible and reliable for everyone.
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-ink">
            <p>
              Getting the right financial support can be complicated and slow. We make it smooth by
              connecting customers with the options that suit them, across multiple banks and NBFCs.
            </p>
            <p>
              We build relationships on trust, reliability and consistent support, so the people we serve
              can grow and reach their financial goals.
            </p>
          </div>

          <ul className="mt-8 grid gap-3">
            {highlights.map(({ icon: Icon, term, detail }) => (
              <li
                key={term}
                className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-4 transition duration-300 hover:border-gold/70 hover:shadow-[0_16px_32px_-22px_rgb(20_48_85/0.45)]"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold-deep transition-colors duration-300 group-hover:bg-gold group-hover:text-navy-deep">
                  <Icon aria-hidden className="size-5" />
                </span>
                <span>
                  <span className="block text-sm text-slate-ink">{term}</span>
                  <span className="block font-semibold">{detail}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/about" className={cn(buttonVariants({ size: "xl", variant: "gold" }), "group")}>
              More about us
              <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <a
              href={site.phoneHref}
              className={cn(buttonVariants({ size: "xl", variant: "outline" }), "border-navy/25")}
            >
              <Phone /> {site.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
