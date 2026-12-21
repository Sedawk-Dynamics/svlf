import { breadcrumbSchema, JsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export type LegalSection = { title: string; intro?: string; items?: string[] };

type Props = { title: string; intro: string; sections: LegalSection[]; path: string };

export function LegalPage({ title, intro, sections, path }: Props) {
  const link = "font-medium text-navy underline underline-offset-4";
  return (
    <article className="shell pt-40 pb-24 lg:pt-48 lg:pb-32">
      <JsonLd data={breadcrumbSchema([[title, path]])} />
      <div className="mx-auto max-w-3xl">
        <h1 className="text-[clamp(2.5rem,5vw,4rem)] leading-[1.04] font-bold tracking-[-0.04em]">{title}</h1>
        <p className="mt-6 text-xl leading-relaxed text-slate-ink">{intro}</p>
        {sections.map((s, i) => (
          <section key={s.title} className="mt-12">
            <h2 className="text-2xl font-semibold tracking-tight">
              {i + 1}. {s.title}
            </h2>
            {s.intro && <p className="mt-3 text-lg leading-relaxed text-slate-ink">{s.intro}</p>}
            {s.items && (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-lg leading-relaxed text-slate-ink marker:text-gold">
                {s.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold tracking-tight">{sections.length + 1}. Contact us</h2>
          <p className="mt-3 text-lg leading-relaxed text-slate-ink">
            For any questions, email{" "}
            <a className={link} href={`mailto:${site.email}`}>
              {site.email}
            </a>{" "}
            or call{" "}
            <a className={link} href={site.phoneHref}>
              {site.phone}
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
