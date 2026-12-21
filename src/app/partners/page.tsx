import { ArrowRight, Handshake, Info, Landmark, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cn } from "cn";
import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";
import { ContactCTA } from "@/components/sections/contact-cta";
import { PartnersDirectory } from "@/components/sections/partners-directory";
import { buttonVariants } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { approach } from "@/lib/content";
import { insurancePartners, lendingPartners, partners } from "@/lib/partners";
import { breadcrumbSchema, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Partner Banks, NBFCs & Insurers",
  description:
    "SVL Finance works with banks, NBFCs and insurers including HDFC Bank, ICICI Bank, Axis Bank, AU Small Finance Bank and Tata AIG, backed by RMK Fincorp.",
  path: "/partners",
});

const featured = [
  "hdfc-bank",
  "icici-bank",
  "axis-bank",
  "au-bank",
  "cholamandalam",
  "smfg",
  "icici-lombard",
  "tata-aig",
  "policybazaar",
].map((slug) => partners.find((p) => p.slug === slug)!);

const strategic = partners.find((p) => p.group === "strategic")!;

function LogoWall() {
  return (
    <div className="relative">
      <div className="relative overflow-hidden rounded-[2rem] bg-gold p-4 shadow-[0_30px_60px_-30px_rgb(143_86_0/0.7)] sm:p-6">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(12_33_64/0.14)_1.2px,transparent_1.8px)] bg-[size:20px_20px]"
        />
        <ul className="relative grid grid-cols-3 gap-3 sm:gap-4">
          {featured.map((p, i) => (
            <li
              key={p.slug}
              className="float-y grid h-20 place-items-center rounded-2xl bg-white px-3 shadow-[0_10px_24px_-14px_rgb(12_33_64/0.55)] sm:h-24 sm:px-4"
              style={{ "--delay": `${(i % 3) * 0.6 + Math.floor(i / 3) * 0.3}s` } as React.CSSProperties}
            >
              <div className="relative h-9 w-full sm:h-11">
                <Image
                  src={p.logo!}
                  alt={p.name}
                  fill
                  loading="eager"
                  sizes="(min-width: 640px) 150px, 90px"
                  unoptimized={p.logo!.endsWith(".svg")}
                  className="object-contain"
                />
              </div>
            </li>
          ))}
        </ul>
        <p className="relative mt-4 text-center text-sm font-semibold text-navy-deep sm:mt-5">
          and {partners.length - featured.length} more partners across India
        </p>
      </div>
      <div className="absolute -top-5 -left-2 flex items-center gap-2.5 rounded-2xl bg-navy-deep px-4 py-3 text-white shadow-[0_18px_40px_-18px_rgb(12_33_64/0.7)] sm:-left-6">
        <span className="font-heading text-2xl leading-none font-bold text-gold-light">
          <CountUp value={partners.length} />
        </span>
        <span className="text-sm leading-tight font-medium">
          trusted
          <br />
          partners
        </span>
      </div>
    </div>
  );
}

export default function PartnersPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([["Partners", "/partners"]])} />
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div
          aria-hidden
          className="drift pointer-events-none absolute -top-40 -right-40 size-[42rem] rounded-full bg-[radial-gradient(circle,rgb(251_215_57/0.32),transparent_65%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-[radial-gradient(rgb(240_174_25/0.4)_1.2px,transparent_1.8px)] [mask-image:linear-gradient(to_top,black,transparent)] bg-[size:22px_22px]"
        />
        <div className="shell relative grid items-center gap-x-16 gap-y-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-gold/50 bg-gold/10 px-4 py-1.5 text-sm font-semibold text-gold-deep">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-gold" />
              </span>
              Our partners
            </p>
            <h1 className="mt-6 text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.04] font-bold tracking-[-0.045em]">
              Many trusted partners. <span className="marker">One team</span> to guide you.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-ink lg:text-xl">
              We work with leading banks, NBFCs and insurers, so you can compare options without visiting each
              one. Our team explains them in plain language and guides you through every step.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className={cn(buttonVariants({ size: "xl", variant: "gold" }), "group")}>
                Talk to our team
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/services"
                className={cn(buttonVariants({ size: "xl", variant: "outline" }), "border-navy/25")}
              >
                Explore services
              </Link>
            </div>
            <ul className="mt-10 grid max-w-md grid-cols-2 gap-3">
              {[
                { href: "#lending", icon: Landmark, count: lendingPartners.length, label: "Lending partners" },
                { href: "#insurance", icon: ShieldCheck, count: insurancePartners.length, label: "Insurance partners" },
              ].map(({ href, icon: Icon, count, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="group flex items-center gap-3 rounded-2xl border border-line bg-white p-3.5 transition duration-300 hover:-translate-y-0.5 hover:border-gold"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold-deep transition-colors group-hover:bg-gold group-hover:text-navy-deep">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <span>
                      <span className="block font-heading text-2xl leading-none font-bold">
                        <CountUp value={count} />
                      </span>
                      <span className="mt-1 block text-sm text-slate-ink">{label}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15} className="mx-auto w-full max-w-xl lg:col-span-6 lg:max-w-none">
            <LogoWall />
          </Reveal>
        </div>
      </section>

      {/* Strategic funding partner */}
      <section aria-labelledby="strategic-title" className="shell pb-16 lg:pb-20">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-navy-deep p-6 text-white sm:p-10 lg:flex lg:items-center lg:gap-12 lg:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-28 -right-20 size-96 rounded-full bg-[radial-gradient(circle,rgb(240_174_25/0.35),transparent_65%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.07)_1px,transparent_1.6px)] [mask-image:linear-gradient(to_left,black,transparent_70%)] bg-[size:20px_20px]"
          />
          <div className="relative grid size-28 shrink-0 place-items-center rounded-3xl bg-gold font-heading text-3xl font-bold tracking-tight text-navy-deep shadow-[0_20px_40px_-18px_rgb(240_174_25/0.8)] sm:size-32 sm:text-4xl">
            {strategic.name.slice(0, 3).toUpperCase()}
          </div>
          <div className="relative mt-7 lg:mt-0">
            <Eyebrow tone="dark">
              <Handshake aria-hidden className="size-4" /> SVL strategic funding partner
            </Eyebrow>
            <h2 id="strategic-title" className="mt-3 text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.03em]">
              {strategic.name}
            </h2>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-white/75">
              Our strategic funding partner, backing SVL Finance as we grow and helping us reach more customers
              across Rajasthan.
            </p>
          </div>
        </Reveal>
      </section>

      <PartnersDirectory />

      {/* How we work with partners */}
      <section aria-labelledby="process-title" className="bg-mist py-20 lg:py-28">
        <div className="shell">
          <Reveal className="max-w-2xl">
            <Eyebrow>How it works</Eyebrow>
            <h2 id="process-title" className="display-lg mt-3">
              How we work with our partners for you
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((step, i) => (
              <li key={step.title}>
                <Reveal
                  delay={i * 0.08}
                  className="h-full rounded-2xl border border-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-gold"
                >
                  <span className="grid size-11 place-items-center rounded-full bg-gold font-heading text-lg font-bold text-navy-deep">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 text-xl font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-ink">{step.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          <Reveal className="mt-10 flex gap-3 rounded-2xl border border-line bg-white p-5 text-sm leading-relaxed text-slate-ink">
            <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-gold-deep" />
            <p>
              SVL Finance is a facilitator and does not lend money or issue insurance policies itself. Eligibility,
              interest rates, premiums and approval are decided by each partner. Partner names and logos are
              trademarks of their respective owners.
            </p>
          </Reveal>
        </div>
      </section>

      <ContactCTA compact />
    </>
  );
}
