import { ArrowRight, Eye, MapPin, Phone, Target } from "lucide-react";
import type { Metadata } from "next";
import { Yatra_One } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { cn } from "cn";
import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";
import { AboutHeroSlider } from "@/components/sections/about-hero-slider";
import { BranchExplorer } from "@/components/sections/branch-explorer";
import { ContactCTA } from "@/components/sections/contact-cta";
import { buttonVariants } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { values } from "@/lib/content";
import { breadcrumbSchema, JsonLd, pageMetadata } from "@/lib/seo";
import { branchCount, branchDistrict, branches, leadership, site } from "@/lib/site";

const yatra = Yatra_One({ weight: "400", subsets: ["devanagari"], display: "swap" });

export const metadata: Metadata = pageMetadata({
  title: "About Us & Branches in Hanumangarh",
  description:
    "Meet SVL Finance: our mission, leadership and branches in Nohar, Bhadra, Rawatsar, Hanumangarh and Pilibanga, serving families and businesses in Rajasthan.",
  path: "/about",
});

const statements = [
  {
    title: "Our mission",
    icon: Target,
    lead: "To simplify financial access with fast, transparent and reliable solutions.",
    body: "We bridge the gap between customers and financial institutions through a single platform. By focusing on customer needs, quick processing and minimal documentation, we aim to save people time and earn their trust.",
  },
  {
    title: "Our vision",
    icon: Eye,
    lead: "To become a leading and most trusted financial service provider.",
    body: "We want individuals, farmers and businesses across India to reach financial services easily, and to achieve independence and growth with them.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([["About us", "/about"]])} />
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div
          aria-hidden
          className="drift pointer-events-none absolute -top-40 -right-40 size-[42rem] rounded-full bg-[radial-gradient(circle,rgb(251_215_57/0.35),transparent_65%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-48 -left-40 size-[32rem] rounded-full bg-[radial-gradient(circle,rgb(20_48_85/0.08),transparent_65%)]"
        />
        {/* Bandhani-style dot pattern, fading out towards the top */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-[radial-gradient(rgb(240_174_25/0.45)_1.2px,transparent_1.8px)] [mask-image:linear-gradient(to_top,black,transparent)] bg-[size:22px_22px]"
        />
        <div className="shell relative grid items-center gap-x-16 gap-y-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-gold/50 bg-gold/10 px-4 py-1.5 text-sm font-semibold text-gold-deep">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-gold" />
              </span>
              About SVL Finance · Nohar, Rajasthan
            </p>
            <p lang="hi" className={cn(yatra.className, "mt-7 text-2xl text-gold-deep sm:text-3xl")}>
              आपका भरोसेमंद साथी
            </p>
            <h1 className="mt-3 text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.04] font-bold tracking-[-0.045em]">
              A trusted <span className="marker">companion</span> between people and institutions
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-ink lg:text-xl">
              SVL Finance helps individuals, farmers and small businesses reach financial support easily,
              through simple, transparent and quick service delivered at their doorstep.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className={cn(buttonVariants({ size: "xl", variant: "gold" }), "group")}>
                Talk to our team
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/about/leadership"
                className={cn(buttonVariants({ size: "xl", variant: "outline" }), "border-navy/25")}
              >
                Meet our leadership
              </Link>
            </div>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4">
              {[
                { value: <CountUp value={branchCount} />, label: "Branches in Rajasthan" },
                { value: branchDistrict, label: "District served", small: true },
                { value: "Banks & NBFCs", label: "Partner network", small: true },
              ].map((s) => (
                <div key={s.label} className="border-l-2 border-gold pl-4">
                  <dt className="sr-only">{s.label}</dt>
                  <dd
                    className={cn(
                      "font-heading font-bold tracking-tight",
                      s.small ? "pt-1.5 text-lg leading-tight" : "text-4xl leading-none",
                    )}
                  >
                    {s.value}
                  </dd>
                  <dd className="mt-2 text-sm text-slate-ink">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-6">
            <AboutHeroSlider />
          </Reveal>
        </div>
      </section>

      {/* Values ticker */}
      <section aria-label="Our values" className="marquee-pause overflow-hidden bg-gold py-4 text-navy-deep">
        {/* Each copy repeats the values so one copy is wider than any screen; otherwise a gap shows. */}
        <div className="marquee flex w-max [--marquee:75s]">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
              {[...values, ...values, ...values].map((v, i) => (
                <li key={`${v.title}-${i}`} aria-hidden={i >= values.length || undefined} className="flex items-center gap-8 pr-8 font-heading text-lg font-semibold whitespace-nowrap lg:text-xl">
                  {v.title}
                  <span aria-hidden className="size-2 rotate-45 bg-navy" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* Mission and vision */}
      <section aria-label="Mission and vision" className="shell py-20 lg:py-28">
        <div className="grid gap-5 md:grid-cols-2">
          {statements.map((s, i) => {
            const Icon = s.icon;
            const dark = i === 1;
            return (
              <Reveal
                key={s.title}
                delay={i * 0.1}
                className={cn(
                  "group relative h-full overflow-hidden rounded-3xl p-8 transition duration-300 hover:-translate-y-1 lg:p-10",
                  dark
                    ? "bg-gradient-to-br from-navy to-navy-deep text-white"
                    : "border border-line bg-white hover:border-gold/60 hover:shadow-[0_24px_48px_-28px_rgb(20_48_85/0.4)]",
                )}
              >
                <div
                  aria-hidden
                  className="absolute -top-16 -right-16 size-48 rounded-full bg-gold/15 transition-transform duration-500 group-hover:scale-125"
                />
                <span
                  className={cn(
                    "relative grid size-14 place-items-center rounded-2xl",
                    dark ? "bg-gold text-navy-deep" : "bg-gold/15 text-gold-deep",
                  )}
                >
                  <Icon aria-hidden className="size-7" strokeWidth={1.75} />
                </span>
                <h2 className="relative mt-7">
                  <Eyebrow tone={dark ? "dark" : "light"}>{s.title}</Eyebrow>
                </h2>
                <p className="relative mt-4 font-heading text-2xl leading-snug font-semibold tracking-[-0.02em] lg:text-[1.875rem]">
                  {s.lead}
                </p>
                <p className={cn("relative mt-4 leading-relaxed", dark ? "text-white/75" : "text-slate-ink")}>
                  {s.body}
                </p>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Leadership */}
      <section aria-labelledby="leadership" className="bg-mist py-20 lg:py-28">
        <div className="shell">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>The people behind SVL</Eyebrow>
              <h2 id="leadership" className="display-lg mt-3">
                Leadership
              </h2>
            </div>
            <Link href="/about/leadership" className={cn(buttonVariants({ size: "xl", variant: "gold" }), "group")}>
              Full leadership hierarchy
              <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
          <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {leadership.map((p, i) => (
              <li key={p.name}>
                <Reveal
                  delay={i * 0.07}
                  className="group h-full rounded-2xl border border-line bg-white p-2 sm:p-3 shadow-[0_1px_2px_rgb(20_48_85/0.06)] transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_14px_30px_-12px_rgb(20_48_85/0.25)]"
                >
                  <div className="relative aspect-square overflow-hidden rounded-xl bg-gradient-to-br from-navy to-navy-deep">
                    {p.photo ? (
                      <Image
                        src={p.photo}
                        alt={p.name}
                        fill
                        sizes="(min-width: 1024px) 18rem, 45vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <span
                        aria-hidden
                        className="grid size-full place-items-center font-heading text-4xl font-semibold tracking-tight text-gold sm:text-5xl"
                      >
                        {p.name.split(" ").map((w) => w[0]).join("")}
                      </span>
                    )}
                  </div>
                  <div className="px-1.5 pt-3 pb-1.5 sm:px-2 sm:pt-4 sm:pb-2">
                    <h3 className="text-base font-semibold tracking-tight sm:text-lg">{p.name}</h3>
                    <p className="mt-1 inline-block rounded-lg bg-gold/15 px-2.5 py-0.5 text-xs font-medium text-gold-deep sm:text-sm">
                      {p.role}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-ink sm:text-sm">{p.bio}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Branches */}
      <section aria-labelledby="branches" className="shell scroll-mt-24 py-20 lg:py-28">
        <div className="grid items-start gap-x-16 gap-y-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>Our network</Eyebrow>
            <h2 id="branches" className="display-lg mt-3">
              A branch <span className="marker">close to home</span>
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-ink">
              Five branches across {branchDistrict} district, led from our head office in Nohar. Our local teams
              know the communities they serve, and we can also come to your doorstep.
            </p>
            <ul className="mt-7 flex max-w-md flex-wrap gap-2">
              {branches.map((b) => (
                <li
                  key={b.name}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold",
                    b.headOffice ? "bg-navy text-white" : "border border-line bg-white text-navy",
                  )}
                >
                  <MapPin aria-hidden className={cn("size-3.5", b.headOffice ? "text-gold-light" : "text-gold")} />
                  {b.name}
                  {b.headOffice && <span className="font-medium text-white/70">· Head office</span>}
                </li>
              ))}
            </ul>
            <div className="mt-8 grid max-w-sm grid-cols-2 gap-3">
              <div className="rounded-2xl bg-gold p-5 text-navy-deep">
                <p className="font-heading text-4xl font-bold">
                  <CountUp value={branchCount} />
                </p>
                <p className="mt-1 text-sm font-medium">Branches in {branchDistrict}</p>
              </div>
              <div className="rounded-2xl bg-navy p-5 text-white">
                <p className="font-heading text-2xl leading-10 font-bold text-gold-light">6 days</p>
                <p className="mt-1 text-sm font-medium text-white/80">a week, Mon to Sat</p>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className={cn(buttonVariants({ size: "xl", variant: "gold" }), "group")}>
                Book a visit
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <a href={site.phoneHref} className={cn(buttonVariants({ size: "xl", variant: "outline" }), "border-navy/25")}>
                <Phone /> Call us
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <BranchExplorer />
          </Reveal>
        </div>
      </section>

      <ContactCTA compact />
    </>
  );
}
