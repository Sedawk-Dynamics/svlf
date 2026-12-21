import { ArrowRight, Landmark, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "cn";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { insurancePartners, lendingPartners, type Partner } from "@/lib/partners";

function Tile({ partner, hidden }: { partner: Partner; hidden: boolean }) {
  return (
    <li aria-hidden={hidden || undefined} className="group w-28 shrink-0 sm:w-36">
      <div className="grid h-16 place-items-center rounded-2xl bg-white px-3 shadow-[0_8px_20px_-12px_rgb(12_33_64/0.45)] ring-1 ring-navy/5 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_16px_28px_-14px_rgb(12_33_64/0.55)] sm:h-20 sm:px-4">
        {partner.logo ? (
          <div className="relative h-9 w-full sm:h-11">
            <Image
              src={partner.logo}
              alt="" // The name is shown as text right below the logo.
              fill
              sizes="(min-width: 640px) 120px, 96px"
              unoptimized={partner.logo.endsWith(".svg")}
              className="object-contain"
            />
          </div>
        ) : (
          <span className="text-center font-heading text-sm leading-tight font-bold text-navy">{partner.name}</span>
        )}
      </div>
      <p className="mt-2 truncate px-1 text-center text-xs font-medium text-navy-deep/80">{partner.name}</p>
    </li>
  );
}

function Row({ partners, reverse = false, label }: { partners: Partner[]; reverse?: boolean; label: string }) {
  // Repeat the list inside each copy so a copy is always wider than the screen.
  const copy = [...partners, ...partners];
  return (
    <div
      role="region"
      aria-label={label}
      className="marquee-pause overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
    >
      <div
        className={cn("marquee flex w-max py-2", reverse && "marquee-reverse")}
        style={{ "--marquee": `${copy.length * 3}s` } as React.CSSProperties}
      >
        {[0, 1].map((c) => (
          <ul key={c} className="flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4">
            {copy.map((p, i) => (
              <Tile key={`${p.slug}-${i}`} partner={p} hidden={c === 1 || i >= partners.length} />
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** Two moving rows of partner logos on a yellow band. */
export function PartnersStrip() {
  const groups = [
    { label: "Lending partners", icon: Landmark, partners: lendingPartners, href: "/partners#lending" },
    { label: "Insurance partners", icon: ShieldCheck, partners: insurancePartners, href: "/partners#insurance" },
  ];
  return (
    <section id="partners" aria-labelledby="partners-title" className="relative overflow-hidden bg-gold pt-14 pb-12 text-navy-deep lg:pt-20 lg:pb-14">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(12_33_64/0.12)_1.2px,transparent_1.8px)] [mask-image:linear-gradient(to_bottom,black,transparent_70%)] bg-[size:22px_22px]"
      />
      <Reveal className="shell relative flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow tone="onGold">Our partners</Eyebrow>
          <h2 id="partners-title" className="mt-3 max-w-2xl text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.1] font-semibold tracking-[-0.03em]">
            Working with leading banks, NBFCs and insurers
          </h2>
        </div>
        <ul className="flex flex-wrap gap-2">
          {groups.map(({ label, icon: Icon, partners, href }) => (
            <li key={label}>
              <Link
                href={href}
                className="flex items-center gap-2 rounded-full bg-navy-deep px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-navy"
              >
                <Icon aria-hidden className="size-4 text-gold-light" />
                <span className="font-semibold text-gold-light">{partners.length}</span> {label.toLowerCase()}
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="relative mt-10 space-y-6 lg:mt-12">
        {groups.map(({ label, icon: Icon, partners }, i) => (
          <div key={label}>
            <p className="shell mb-3 flex items-center gap-2 text-sm font-semibold">
              <Icon aria-hidden className="size-4" />
              {label}
            </p>
            <Row partners={partners} reverse={i === 1} label={label} />
          </div>
        ))}
      </div>

      <div className="shell relative mt-10 flex justify-center">
        <Link href="/partners" className={cn(buttonVariants({ size: "xl" }), "group")}>
          View all {lendingPartners.length + insurancePartners.length} partners
          <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
