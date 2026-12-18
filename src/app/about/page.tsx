import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cn } from "cn";
import { Reveal } from "@/components/motion/reveal";
import { ContactCTA } from "@/components/sections/contact-cta";
import { buttonVariants } from "@/components/ui/button";
import { branches, leadership } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The mission, vision, leadership and branch network of SVL Finance, the brand of Shri Vaibhav Laxmi Corporation Pvt. Ltd.",
};

const statements = [
  {
    title: "Our mission",
    lead: "To simplify financial access with fast, transparent and reliable solutions.",
    body: "We bridge the gap between customers and financial institutions through a single platform. By focusing on customer needs, quick processing and minimal documentation, we aim to save people time and earn their trust.",
  },
  {
    title: "Our vision",
    lead: "To become a leading and most trusted financial service provider.",
    body: "We want individuals, farmers and businesses across India to reach financial services easily, and to achieve independence and growth with them.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-[radial-gradient(48rem_32rem_at_88%_0%,rgb(240_174_25/0.16),transparent_70%)] pt-40 pb-20 lg:pt-52 lg:pb-28">
        <Reveal className="shell">
          <h1 className="max-w-5xl text-[clamp(2.75rem,6vw,5.25rem)] leading-[1.02] font-bold tracking-[-0.045em]">
            A trusted companion between people and institutions
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-slate-ink">
            SVL Finance helps individuals, farmers and small businesses reach financial support easily,
            through simple, transparent and quick service delivered at their doorstep.
          </p>
        </Reveal>
      </section>

      <div className="shell pb-24 lg:pb-32">
        {statements.map((s) => (
          <Reveal
            key={s.title}
            className="grid gap-x-16 gap-y-5 border-t border-line py-12 lg:grid-cols-12 lg:py-16"
          >
            <h2 className="text-xl font-semibold text-gold-deep lg:col-span-3">{s.title}</h2>
            <div className="lg:col-span-9">
              <p className="font-heading text-3xl leading-tight font-semibold tracking-[-0.03em] text-balance lg:text-[2.75rem]">
                {s.lead}
              </p>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-ink">{s.body}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <section aria-labelledby="leadership" className="bg-mist py-24 lg:py-32">
        <div className="shell">
          <Reveal>
            <h2 id="leadership" className="display-lg">
              Leadership
            </h2>
          </Reveal>
          <ul className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {leadership.map((p, i) => (
              <li key={p.name}>
                <Reveal delay={i * 0.07}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-navy">
                    {p.photo ? (
                      <Image
                        src={p.photo}
                        alt={p.name}
                        fill
                        sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 92vw"
                        className="object-cover object-top"
                      />
                    ) : (
                      <span
                        aria-hidden
                        className="grid size-full place-items-center font-heading text-7xl font-semibold tracking-tight text-gold"
                      >
                        {p.name.split(" ").map((w) => w[0]).join("")}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-5 text-xl font-semibold tracking-tight">{p.name}</h3>
                  <p className="font-medium text-gold-deep">{p.role}</p>
                  <p className="mt-2 leading-relaxed text-slate-ink">{p.bio}</p>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal className="mt-20">
            <Link
              href="/about/leadership"
              className={cn(buttonVariants({ size: "xl", variant: "outline" }), "group border-navy/25")}
            >
              See our leadership hierarchy
              <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="branches" className="shell py-24 lg:py-32">
        <Reveal>
          <h2 id="branches" className="display-lg">
            Our branches in Rajasthan
          </h2>
        </Reveal>
        <div className="mt-12">
          {branches.map((b) => (
            <Reveal key={b.district} className="grid gap-x-16 gap-y-4 border-t border-line py-10 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <h3 className="text-2xl font-semibold tracking-tight">{b.district}</h3>
                <p className="mt-1 text-slate-ink">{b.places.length} locations</p>
              </div>
              <ul className="flex flex-wrap gap-x-7 gap-y-2 text-lg lg:col-span-9">
                {b.places.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
