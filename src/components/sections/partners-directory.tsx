"use client";

import { ArrowRight, Landmark, Search, SearchX, ShieldCheck, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useDeferredValue, useState } from "react";
import { cn } from "cn";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import {
  insurancePartners,
  lendingPartners,
  partnerGroups,
  partners,
  type Partner,
  type PartnerKind,
} from "@/lib/partners";

type Filter = "all" | PartnerKind;

const filters: { key: Filter; label: string; short: string; count: number }[] = [
  { key: "all", label: "All partners", short: "All", count: partners.length },
  { key: "lending", label: "Lending", short: "Lending", count: lendingPartners.length },
  { key: "insurance", label: "Insurance", short: "Insurance", count: insurancePartners.length },
];

const kinds = {
  lending: {
    icon: Landmark,
    eyebrow: "Lending partners",
    title: "Lenders for homes, vehicles and businesses",
    body: "Banks, NBFCs and loan marketplaces we work with to find a suitable loan for you.",
  },
  insurance: {
    icon: ShieldCheck,
    eyebrow: "Insurance partners",
    title: "Insurers for health, vehicles and more",
    body: "Public and private insurers we work with to arrange the right cover for you and your family.",
  },
} as const;

function matches(partner: Partner, query: string) {
  if (!query) return true;
  const text = `${partner.name} ${partner.type} ${partner.focus.join(" ")} ${partner.about}`.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => text.includes(word));
}

function PartnerCard({ partner }: { partner: Partner }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-line bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_22px_44px_-26px_rgb(20_48_85/0.45)] motion-reduce:hover:translate-y-0 sm:p-5">
      {/* Phones: logo beside the name. Larger screens: logo on top. */}
      <div className="flex items-center gap-4 sm:block">
        <div className="grid h-16 w-24 shrink-0 place-items-center rounded-xl bg-white px-2.5 ring-1 ring-line transition-colors duration-300 group-hover:ring-gold/60 sm:h-24 sm:w-auto sm:px-6">
          {partner.logo ? (
            <div className="relative h-10 w-full sm:h-14">
              <Image
                src={partner.logo}
                alt=""
                fill
                sizes="(min-width: 1280px) 220px, (min-width: 640px) 40vw, 96px"
                unoptimized={partner.logo.endsWith(".svg")}
                className="object-contain"
              />
            </div>
          ) : (
            <span className="text-center font-heading text-sm font-bold text-navy">{partner.name}</span>
          )}
        </div>
        <div className="min-w-0 sm:mt-5">
          <p className="w-fit rounded-full bg-gold/15 px-2.5 py-0.5 text-xs font-semibold text-gold-deep">
            {partner.type}
          </p>
          <h4 className="mt-1.5 font-heading text-lg leading-snug font-semibold tracking-tight sm:mt-2">
            {partner.name}
          </h4>
        </div>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-slate-ink sm:mt-1.5">{partner.about}</p>
      <ul aria-label={`${partner.name} is known for`} className="mt-4 hidden flex-wrap gap-1.5 sm:flex">
        {partner.focus.map((f) => (
          <li key={f} className="rounded-full bg-mist px-2.5 py-1 text-xs font-medium text-navy">
            {f}
          </li>
        ))}
      </ul>
      {/* Loan enquiries don't apply to the strategic funding partner. */}
      {partner.group !== "strategic" && (
        <div className="mt-auto pt-4 sm:pt-5">
          <Link
            href={`/contact?partner=${partner.slug}`}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-9 gap-2 rounded-full border-navy/25 px-4 text-sm font-semibold sm:h-10",
              "group-hover:border-navy group-hover:bg-navy group-hover:text-white",
            )}
          >
            Enquire now<span className="sr-only"> about {partner.name}</span>
            <ArrowRight aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>
      )}
    </article>
  );
}

function KindCTA({ kind }: { kind: PartnerKind }) {
  const lending = kind === "lending";
  return (
    <Reveal
      className={cn(
        "relative mt-12 overflow-hidden rounded-3xl p-6 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:p-10",
        lending ? "bg-navy-deep text-white" : "bg-gold text-navy-deep",
      )}
    >
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -top-24 -right-16 size-72 rounded-full",
          lending
            ? "bg-[radial-gradient(circle,rgb(240_174_25/0.35),transparent_65%)]"
            : "bg-[radial-gradient(circle,rgb(255_255_255/0.45),transparent_65%)]",
        )}
      />
      <div className="relative">
        <p className="font-heading text-2xl font-semibold tracking-tight lg:text-3xl">
          {lending ? "Planning a loan?" : "Looking for the right cover?"}
        </p>
        <p className={cn("mt-2 max-w-xl leading-relaxed", lending ? "text-white/75" : "text-navy-deep/80")}>
          {lending
            ? "Tell us what you need. We compare options across our lending partners and guide the paperwork."
            : "Health, vehicle, cattle or life insurance: we help you compare policies and choose what suits you."}
        </p>
      </div>
      <div className="relative mt-6 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
        <Link
          href="/contact"
          className={cn(buttonVariants({ size: "xl", variant: lending ? "gold" : "default" }), "group")}
        >
          Talk to our team
          <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
        <Link
          href={lending ? "/services#loans" : "/services#insurance"}
          className={cn(
            buttonVariants({ size: "xl", variant: lending ? "onDark" : "outline" }),
            !lending && "border-navy-deep/30 bg-transparent hover:bg-white/40",
          )}
        >
          {lending ? "See loan products" : "See insurance services"}
        </Link>
      </div>
    </Reveal>
  );
}

/** Every partner, grouped by category, with a filter and search. */
export function PartnersDirectory() {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const q = useDeferredValue(query.trim());

  const sections = (["lending", "insurance"] as const)
    .filter((kind) => filter === "all" || filter === kind)
    .map((kind) => ({
      kind,
      groups: partnerGroups
        .filter((g) => g.kind === kind)
        .map((group) => ({ group, items: partners.filter((p) => p.group === group.key && matches(p, q)) }))
        .filter((g) => g.items.length > 0),
    }))
    .filter((s) => s.groups.length > 0);

  const shown = sections.reduce((n, s) => n + s.groups.reduce((m, g) => m + g.items.length, 0), 0);

  return (
    <div className="bg-[linear-gradient(180deg,var(--color-mist),#fff_40rem)]">
      <div className="sticky top-18 z-30 border-y border-line bg-white/90 backdrop-blur-xl">
        <div className="shell flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label="Filter partners" className="-mx-1 flex gap-1 overflow-x-auto px-1 [scrollbar-width:none]">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={filter === f.key}
                onClick={() => setFilter(f.key)}
                className={cn(
                  "relative flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                  filter === f.key ? "text-navy-deep" : "text-slate-ink hover:bg-mist hover:text-navy",
                )}
              >
                {filter === f.key && (
                  <motion.span
                    layoutId="partner-filter"
                    className="absolute inset-0 rounded-full bg-gold"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  />
                )}
                <span className="relative sm:hidden">{f.short}</span>
                <span className="relative hidden sm:inline">{f.label}</span>
                <span
                  className={cn(
                    "relative rounded-full px-2 py-0.5 text-xs tabular-nums",
                    filter === f.key ? "bg-navy text-gold-light" : "bg-mist text-slate-ink",
                  )}
                >
                  {f.count}
                </span>
              </button>
            ))}
          </div>

          <label className="relative block sm:w-80">
            <span className="sr-only">Search partners</span>
            <Search aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-ink" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or loan type"
              className="h-11 w-full rounded-full border border-line bg-mist/60 pr-10 pl-11 text-[0.9375rem] text-navy transition outline-none placeholder:text-slate-ink/70 focus:border-gold focus:bg-white focus:ring-3 focus:ring-gold/25 [&::-webkit-search-cancel-button]:appearance-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 grid size-7 -translate-y-1/2 place-items-center rounded-full text-slate-ink hover:bg-line"
              >
                <X aria-hidden className="size-4" />
              </button>
            )}
          </label>
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        {shown} {shown === 1 ? "partner" : "partners"} shown
      </p>

      <div className="shell pb-20 lg:pb-28">
        {sections.map(({ kind, groups }) => {
          const meta = kinds[kind];
          const Icon = meta.icon;
          return (
            <section key={kind} id={kind} aria-labelledby={`${kind}-title`} className="scroll-mt-40 pt-14 lg:pt-20">
              <Reveal className="grid items-end gap-x-12 gap-y-4 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-navy text-gold">
                      <Icon aria-hidden className="size-5" strokeWidth={1.75} />
                    </span>
                    <Eyebrow>{meta.eyebrow}</Eyebrow>
                  </div>
                  <h2 id={`${kind}-title`} className="display-lg mt-4 max-w-2xl">
                    {meta.title}
                  </h2>
                </div>
                <p className="max-w-md text-lg leading-relaxed text-slate-ink lg:col-span-5 lg:justify-self-end">
                  {meta.body}
                </p>
              </Reveal>

              {groups.map(({ group, items }) => (
                <div key={group.key} className="mt-12">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="text-xl font-semibold tracking-tight lg:text-2xl">{group.title}</h3>
                    <span className="rounded-full bg-navy px-2.5 py-0.5 text-xs font-semibold text-gold-light tabular-nums">
                      {items.length}
                    </span>
                  </div>
                  <p className="mt-1 text-slate-ink">{group.blurb}</p>
                  <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    <AnimatePresence initial={false}>
                      {items.map((p) => (
                        <motion.li
                          key={p.slug}
                          layout="position"
                          initial={{ opacity: 0, scale: 0.97 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.97 }}
                          transition={{ duration: 0.25 }}
                        >
                          <PartnerCard partner={p} />
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                </div>
              ))}

              <KindCTA kind={kind} />
            </section>
          );
        })}

        {shown === 0 && (
          <div className="mt-14 flex flex-col items-center rounded-3xl border border-dashed border-navy/20 bg-white px-6 py-14 text-center">
            <span className="grid size-14 place-items-center rounded-2xl bg-gold/15 text-gold-deep">
              <SearchX aria-hidden className="size-7" />
            </span>
            <p className="mt-5 font-heading text-xl font-semibold">No partners match “{query.trim()}”</p>
            <p className="mt-2 max-w-md text-slate-ink">
              Try another name or a loan type such as “home”, “vehicle” or “health”. Or ask us directly.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setFilter("all");
                }}
                className={cn(buttonVariants({ size: "xl", variant: "outline" }), "border-navy/25")}
              >
                Show all partners
              </button>
              <Link href="/contact" className={cn(buttonVariants({ size: "xl", variant: "gold" }), "group")}>
                Ask our team
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
