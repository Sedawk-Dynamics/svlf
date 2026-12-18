import { ArrowLeft, BriefcaseBusiness, Crown, Network, Users } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { ContactCTA } from "@/components/sections/contact-cta";
import { hierarchy } from "@/lib/site";

export const metadata: Metadata = {
  title: "Leadership Hierarchy",
  description:
    "SVL Leadership & Beyond: the board, senior management, branch leadership and people of SVL Finance.",
};

const icons = { crown: Crown, briefcase: BriefcaseBusiness, network: Network, users: Users };

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
}

export default function LeadershipPage() {
  return (
    <>
      <section className="pt-36 pb-12 lg:pt-48 lg:pb-16">
        <div className="shell">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 font-medium text-slate-ink transition-colors hover:text-navy"
          >
            <ArrowLeft className="size-4" />
            About us
          </Link>
          <Reveal className="mt-8 rounded-3xl bg-gradient-to-b from-navy to-navy-deep px-7 py-12 text-white sm:px-12 lg:py-16">
            <h1 className="max-w-3xl text-[clamp(2.25rem,5vw,4rem)] leading-[1.04] font-bold tracking-[-0.04em] uppercase">
              SVL Leadership &amp; Beyond
            </h1>
            <p className="mt-5 text-lg text-white/80 lg:text-xl">
              Driven by Leadership. United by Purpose.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-label="Leadership hierarchy" className="shell pb-24 lg:pb-32">
        <ol>
          {hierarchy.map((tier, i) => {
            const Icon = icons[tier.icon];
            return (
              <li key={tier.title} className="border-t border-line py-14 text-center first:border-t-0 lg:py-16">
                <Reveal>
                  <Icon
                    aria-hidden
                    className={i === 0 ? "mx-auto size-9 text-gold-deep" : "mx-auto size-8 text-navy"}
                    strokeWidth={1.75}
                  />
                  <h2 className="mt-4 text-2xl font-bold tracking-tight lg:text-3xl">
                    {String(i + 1).padStart(2, "0")}. {tier.title}
                  </h2>
                  <p className="mt-3 text-lg text-slate-ink">{tier.roles.join(" • ")}</p>
                </Reveal>

                {tier.members.length > 0 && (
                  <ul className="mx-auto mt-10 flex max-w-5xl flex-wrap justify-center gap-6">
                    {tier.members.map((m, j) => (
                      <li key={m.name} className="w-full sm:w-64">
                        <Reveal
                          delay={j * 0.07}
                          className="h-full rounded-2xl border border-line bg-white p-6 shadow-[0_1px_2px_rgb(20_48_85/0.06)]"
                        >
                          <div className="relative mx-auto size-28 overflow-hidden rounded-full bg-navy">
                            {m.photo ? (
                              <Image
                                src={m.photo}
                                alt={m.name}
                                fill
                                sizes="112px"
                                className="object-cover object-top"
                              />
                            ) : (
                              <span
                                aria-hidden
                                className="grid size-full place-items-center font-heading text-3xl font-semibold text-gold"
                              >
                                {initials(m.name)}
                              </span>
                            )}
                          </div>
                          <h3 className="mt-5 text-lg font-semibold tracking-tight">{m.name}</h3>
                          <p className="font-medium text-gold-deep">{m.role}</p>
                          {m.location && <p className="mt-1 text-slate-ink">{m.location}</p>}
                        </Reveal>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ol>
      </section>
      <ContactCTA />
    </>
  );
}
