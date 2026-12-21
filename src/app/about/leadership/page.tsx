import { ChevronDown, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { cn } from "cn";
import { Reveal } from "@/components/motion/reveal";
import { ContactCTA } from "@/components/sections/contact-cta";
import { LeadershipHierarchy } from "@/components/sections/leadership-hierarchy";
import { breadcrumbSchema, JsonLd, pageMetadata } from "@/lib/seo";
import { hierarchy } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Leadership Team",
  description:
    "Meet the people behind SVL Finance, from our board and senior management to the branch leaders and teams serving customers across Hanumangarh, Rajasthan.",
  path: "/about/leadership",
});

const crumbs: [string, string][] = [
  ["About us", "/about"],
  ["Leadership", "/about/leadership"],
];

export default function LeadershipPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <section className="pt-32 pb-12 lg:pt-40 lg:pb-16">
        <div className="shell">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-slate-ink">
              {[["Home", "/"] as const, ...crumbs].map(([name, href], i, all) => (
                <li key={href} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight aria-hidden className="size-3.5" />}
                  {i === all.length - 1 ? (
                    <span aria-current="page" className="text-navy">
                      {name}
                    </span>
                  ) : (
                    <Link href={href} className="transition-colors hover:text-navy hover:underline">
                      {name}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="relative mt-6 overflow-hidden rounded-3xl bg-gradient-to-br from-navy to-navy-deep px-6 py-10 text-white sm:px-10 lg:px-14 lg:py-16">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(36rem_24rem_at_90%_0%,rgb(240_174_25/0.22),transparent_70%)]"
            />
            <div className="relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <Reveal>
                <p className="text-sm font-semibold tracking-[0.2em] text-gold uppercase">Our people</p>
                <h1 className="mt-4 text-[clamp(2.25rem,5vw,4rem)] leading-[1.04] font-bold tracking-[-0.04em] uppercase">
                  SVL Leadership &amp; Beyond
                </h1>
                <p className="mt-5 text-xl font-medium text-gold-light">Driven by Leadership. United by Purpose.</p>
                <p className="mt-4 max-w-md leading-relaxed text-white/75">
                  From the boardroom to our branches, meet the people who keep SVL Finance close to the
                  communities it serves.
                </p>
              </Reveal>

              <Reveal delay={0.15}>
                <nav aria-label="Leadership levels">
                  <ol className="flex flex-col items-center gap-2.5">
                    {hierarchy.map((tier, i) => (
                      <li key={tier.title} style={{ width: `${55 + i * 15}%` }}>
                        <a
                          href={`#level-${i + 1}`}
                          className={cn(
                            "group flex items-center justify-between gap-3 rounded-xl px-4 py-3 transition duration-300 hover:-translate-y-0.5",
                            i === 0
                              ? "bg-gradient-to-r from-gold to-gold-light text-navy-deep shadow-[0_10px_30px_-12px_rgb(240_174_25/0.7)]"
                              : "bg-white/8 ring-1 ring-white/15 hover:bg-white/15",
                          )}
                        >
                          <span className="min-w-0">
                            <span className="block text-[0.6875rem] font-semibold tracking-[0.18em] uppercase opacity-70">
                              Level {String(i + 1).padStart(2, "0")}
                            </span>
                            <span className="block leading-tight font-semibold">{tier.short}</span>
                          </span>
                          <ChevronDown
                            aria-hidden
                            className="size-4 shrink-0 opacity-60 transition-transform group-hover:translate-y-0.5 group-hover:opacity-100"
                          />
                        </a>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-4 text-center text-sm text-white/55">Select a level to jump to it</p>
                </nav>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <LeadershipHierarchy />
      <ContactCTA compact />
    </>
  );
}
