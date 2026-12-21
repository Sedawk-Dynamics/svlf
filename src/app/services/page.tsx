import { ArrowDown, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { cn } from "cn";
import { serviceIcons } from "@/components/icons/service-icons";
import { Reveal } from "@/components/motion/reveal";
import { ContactCTA } from "@/components/sections/contact-cta";
import { buttonVariants } from "@/components/ui/button";
import { insuranceServices, loanProducts } from "@/lib/content";
import { breadcrumbSchema, businessId, JsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Home, Business & Vehicle Loans and Insurance",
  description:
    "Home, personal, business, vehicle and education loans, plus health, vehicle, cattle and life insurance, arranged by SVL Finance with leading banks and NBFCs.",
  path: "/services",
});

const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "SVL Finance loan and insurance services",
  itemListElement: [...loanProducts, ...insuranceServices].map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: s.title,
      serviceType: s.title,
      description: s.body,
      provider: { "@id": businessId },
      areaServed: { "@type": "State", name: "Rajasthan" },
      url: `${site.url}/services#${loanProducts.some((l) => l.title === s.title) ? "loans" : "insurance"}`,
    },
  })),
};

type Service = { icon: keyof typeof serviceIcons; title: string; body: string };

function ServiceGrid({ items, tone }: { items: readonly Service[]; tone: "loan" | "insurance" }) {
  return (
    <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
      {items.map((item, i) => {
        const Icon = serviceIcons[item.icon];
        return (
          <li key={item.title}>
            <Reveal delay={(i % 4) * 0.06} className="h-full">
              <article className="group flex h-full flex-col rounded-2xl border border-line bg-white p-7 transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-[0_20px_40px_-24px_rgb(20_48_85/0.35)] motion-reduce:hover:translate-y-0">
                <span
                  aria-hidden
                  className={cn(
                    "grid size-13 place-items-center rounded-xl transition-colors duration-300",
                    tone === "loan"
                      ? "bg-gold/15 text-[#b97506] group-hover:bg-gold group-hover:text-navy-deep"
                      : "bg-navy text-gold group-hover:bg-navy-deep",
                  )}
                >
                  <Icon className="size-7" strokeWidth={1.5} />
                </span>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-2 mb-6 leading-relaxed text-slate-ink">{item.body}</p>
                <Link
                  href={`/contact?service=${encodeURIComponent(item.title)}`}
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "mt-auto h-11 self-start rounded-full border-navy/25 px-5 text-[0.9375rem] font-semibold",
                    "group-hover:border-navy group-hover:bg-navy group-hover:text-white",
                  )}
                >
                  Enquire now<span className="sr-only"> about {item.title}</span>
                  <ArrowRight className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </article>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}

function SectionHeader({ id, eyebrow, title, body }: { id: string; eyebrow: string; title: string; body: string }) {
  return (
    <Reveal className="grid gap-x-16 gap-y-5 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-6">
        <p className="font-semibold text-gold-deep">{eyebrow}</p>
        <h2 id={id} className="display-lg mt-3">
          {title}
        </h2>
      </div>
      <p className="max-w-xl text-lg leading-relaxed text-slate-ink lg:col-span-6">{body}</p>
    </Reveal>
  );
}

const jumpLink = cn(buttonVariants({ size: "xl", variant: "outline" }), "group border-navy/25 bg-white/60");

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesSchema} />
      <JsonLd data={breadcrumbSchema([["Services", "/services"]])} />
      <section className="bg-[radial-gradient(48rem_32rem_at_88%_0%,rgb(240_174_25/0.16),transparent_70%)] pt-40 pb-16 lg:pt-52 lg:pb-24">
        <Reveal className="shell">
          <h1 className="max-w-4xl text-[clamp(2.75rem,6vw,5.25rem)] leading-[1.02] font-bold tracking-[-0.045em]">
            Loans and insurance, arranged for you
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-slate-ink">
            We connect you with partner banks, NBFCs and insurers, explain your options in plain language
            and guide the paperwork from start to finish.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#loans" className={jumpLink}>
              Loan Products
              <ArrowDown className="transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
            <a href="#insurance" className={jumpLink}>
              Insurance Services
              <ArrowDown className="transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="loans" className="border-t border-line py-24 lg:py-32">
        <div className="shell">
          <SectionHeader
            id="loans"
            eyebrow={`${loanProducts.length} loan products`}
            title="Loan Products"
            body="Whatever you are planning, we help you find a suitable loan from our partner lenders and stay with you until it is done."
          />
          <ServiceGrid items={loanProducts} tone="loan" />
        </div>
      </section>

      <section aria-labelledby="insurance" className="bg-mist py-24 lg:py-32">
        <div className="shell">
          <SectionHeader
            id="insurance"
            eyebrow={`${insuranceServices.length} insurance services`}
            title="Insurance Services"
            body="Protect your health, your family, your vehicle and your livestock with cover arranged through our partner insurers."
          />
          <ServiceGrid items={insuranceServices} tone="insurance" />
          <Reveal>
            <p className="mt-14 max-w-3xl leading-relaxed text-slate-ink">
              SVL Finance is a facilitator. Eligibility, interest rates, premiums and approval are decided by
              the partner bank, NBFC or insurer.
            </p>
          </Reveal>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
