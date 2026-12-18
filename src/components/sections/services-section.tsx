"use client";

import { ArrowRight, ArrowUpRight, LayoutGrid, MessageCircle, Phone } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { cn } from "cn";
import { serviceIcons } from "@/components/icons/service-icons";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { insuranceServices, loanProducts } from "@/lib/content";
import { site } from "@/lib/site";

type Service = { icon: keyof typeof serviceIcons; title: string; body: string };

const tabs: { label: string; tone: "loan" | "insurance"; items: readonly Service[] }[] = [
  { label: "Loans", tone: "loan", items: loanProducts },
  { label: "Insurance", tone: "insurance", items: insuranceServices },
];

const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  "Hello SVL Finance, I would like to know more about your services.",
)}`;

function ServiceCard({ item, tone }: { item: Service; tone: "loan" | "insurance" }) {
  const Icon = serviceIcons[item.icon];
  return (
    <Link
      href={`/contact?service=${encodeURIComponent(item.title)}`}
      className="group flex h-full flex-col rounded-2xl border border-line bg-white p-4 transition sm:p-6 duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_20px_40px_-24px_rgb(20_48_85/0.4)] motion-reduce:hover:translate-y-0"
    >
      <span className="flex items-start justify-between">
        <span
          aria-hidden
          className={cn(
            "grid size-12 place-items-center rounded-xl transition-colors duration-300",
            tone === "loan"
              ? "bg-gold/15 text-gold-deep group-hover:bg-gold group-hover:text-navy-deep"
              : "bg-navy text-gold group-hover:bg-navy-deep",
          )}
        >
          <Icon className="size-6" strokeWidth={1.5} />
        </span>
        <ArrowUpRight
          aria-hidden
          className="size-5 text-slate-ink/40 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-deep"
        />
      </span>
      <span className="mt-4 block font-heading text-base leading-snug font-semibold tracking-tight sm:mt-5 sm:text-lg">
        {item.title}
      </span>
      <span className="mt-1.5 hidden text-sm leading-relaxed text-slate-ink sm:block">{item.body}</span>
      <span className="mt-auto pt-4 text-sm font-semibold text-navy transition-colors group-hover:text-gold-deep sm:pt-5">
        Enquire now<span className="sr-only"> about {item.title}</span>
      </span>
    </Link>
  );
}

/** Loans and insurance on the home page, with a tab for each and quick ways to get in touch. */
export function ServicesSection() {
  const [active, setActive] = useState(0);
  const tab = tabs[active];
  const fillerNeeded = tab.items.length % 4 === 3;

  return (
    <section id="services" aria-labelledby="services-title" className="py-24 lg:py-32">
      <div className="shell">
        <Reveal className="grid items-end gap-x-16 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>Our services</Eyebrow>
            <h2 id="services-title" className="display-lg mt-3">
              Loans and insurance, arranged for you
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-ink">
              Pick what you need. We compare options from our partner banks, NBFCs and insurers and guide you
              through every step.
            </p>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <div
              role="tablist"
              aria-label="Service type"
              className="inline-flex gap-1 rounded-full bg-mist p-1.5 ring-1 ring-line"
            >
              {tabs.map((t, i) => (
                <button
                  key={t.label}
                  type="button"
                  role="tab"
                  id={`service-tab-${i}`}
                  aria-selected={active === i}
                  aria-controls="service-panel"
                  onClick={() => setActive(i)}
                  className={cn(
                    "relative flex items-center gap-2 rounded-full px-5 py-2.5 font-semibold transition-colors sm:px-6",
                    active === i ? "text-navy-deep" : "text-slate-ink hover:text-navy",
                  )}
                >
                  {active === i && (
                    <motion.span
                      layoutId="service-tab"
                      className="absolute inset-0 rounded-full bg-gold shadow-[0_6px_16px_-8px_rgb(143_86_0/0.8)]"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                  <span className="relative">{t.label}</span>
                  <span
                    className={cn(
                      "relative rounded-full px-2 py-0.5 text-xs tabular-nums",
                      active === i ? "bg-navy text-gold-light" : "bg-white text-slate-ink",
                    )}
                  >
                    {t.items.length}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div id="service-panel" role="tabpanel" aria-labelledby={`service-tab-${active}`} className="mt-10 lg:mt-12">
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul
              key={tab.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
            >
              {tab.items.map((item) => (
                <li key={item.title}>
                  <ServiceCard item={item} tone={tab.tone} />
                </li>
              ))}
              {fillerNeeded && (
                <li>
                  <Link
                    href="/services"
                    className="group flex h-full flex-col justify-between rounded-2xl bg-gold p-4 text-navy-deep sm:p-6 transition duration-300 hover:-translate-y-1 hover:bg-gold-light motion-reduce:hover:translate-y-0"
                  >
                    <LayoutGrid aria-hidden className="size-7" strokeWidth={1.5} />
                    <span>
                      <span className="mt-6 block font-heading text-base leading-snug font-bold tracking-tight sm:mt-8 sm:text-xl">
                        See all services in detail
                      </span>
                      <span className="mt-3 flex items-center gap-2 text-sm font-semibold">
                        View services
                        <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </span>
                  </Link>
                </li>
              )}
            </motion.ul>
          </AnimatePresence>
        </div>

        <Reveal className="relative mt-8 overflow-hidden rounded-3xl bg-navy-deep p-6 text-white sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -right-16 size-72 rounded-full bg-[radial-gradient(circle,rgb(240_174_25/0.35),transparent_65%)]"
          />
          <div className="relative">
            <p className="font-heading text-2xl font-semibold tracking-tight lg:text-3xl">
              Not sure which option fits you?
            </p>
            <p className="mt-2 max-w-xl leading-relaxed text-white/75">
              Tell us what you are planning and we will explain your options in plain language.
            </p>
          </div>
          <div className="relative mt-6 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
            <Link href="/contact" className={cn(buttonVariants({ size: "xl", variant: "gold" }), "group")}>
              Get guidance
              <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ size: "xl", variant: "onDark" })}
            >
              <MessageCircle /> WhatsApp
            </a>
            <a href={site.phoneHref} className={buttonVariants({ size: "xl", variant: "onDark" })}>
              <Phone /> Call
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
