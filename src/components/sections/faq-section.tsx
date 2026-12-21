import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";
import { cn } from "cn";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { faqs } from "@/lib/content";
import { JsonLd } from "@/lib/seo";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

/** Common questions, answered in an accordion that works without JavaScript. */
export function FaqSection() {
  return (
    <section aria-labelledby="faq-title" className="shell py-20 lg:py-28">
      <JsonLd data={faqSchema} />
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <Eyebrow>FAQ</Eyebrow>
          <h2 id="faq-title" className="display-lg mt-3">
            Questions, answered
          </h2>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-slate-ink">
            Quick answers about how SVL Finance works. Can’t find yours? Our team is a call away.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/services" className={cn(buttonVariants({ size: "xl", variant: "gold" }), "group")}>
              Our services
              <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link href="/contact" className={cn(buttonVariants({ size: "xl", variant: "outline" }), "border-navy/25")}>
              Ask a question
            </Link>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-8">
          <ul className="divide-y divide-line border-y border-line">
            {faqs.map((f, i) => (
              <li key={f.q}>
                <details name="faq" open={i === 0} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-heading text-lg font-semibold tracking-tight transition-colors hover:text-gold-deep lg:text-xl [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span
                      aria-hidden
                      className="grid size-9 shrink-0 place-items-center rounded-full bg-mist text-navy transition duration-300 group-open:rotate-45 group-open:bg-gold group-open:text-navy-deep"
                    >
                      <Plus className="size-4.5" />
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-6 leading-relaxed text-slate-ink">{f.a}</p>
                </details>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
