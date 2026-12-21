import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { CareerForm } from "@/components/sections/career-form";
import { breadcrumbSchema, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Careers – Work With Us in Nohar, Rajasthan",
  description:
    "Build a career in financial services with SVL Finance in Hanumangarh, Rajasthan. Share your details and resume, and we will contact you when a role opens.",
  path: "/careers",
});

const steps = [
  { title: "Share your details", body: "Fill in the form and add your resume." },
  { title: "We review your profile", body: "Our team reads every registration we receive." },
  { title: "We get in touch", body: "If a suitable opportunity becomes available, we will contact you." },
];

export default function CareersPage() {
  return (
    <section className="bg-[linear-gradient(180deg,#fff,var(--color-mist))] pt-36 pb-24 lg:pt-48 lg:pb-36">
      <JsonLd data={breadcrumbSchema([["Careers", "/careers"]])} />
      <div className="shell grid gap-x-20 gap-y-16 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="font-semibold text-gold-deep">Careers</p>
          <h1 className="mt-3 text-[clamp(2.75rem,5.4vw,4.75rem)] leading-[1.02] font-bold tracking-[-0.045em]">
            Build Your Future With Us
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-ink">
            We are always interested in connecting with talented and motivated individuals. Register your
            details and share your resume with us. Our team will review your profile and contact you if a
            suitable opportunity becomes available.
          </p>
          <h2 className="mt-12 text-xl font-semibold tracking-tight">How it works</h2>
          <ol className="mt-6 space-y-6">
            {steps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-x-3">
                <span
                  aria-hidden
                  className="grid size-9 place-items-center rounded-full bg-gold/20 font-heading font-semibold text-gold-deep"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="mt-0.5 leading-relaxed text-slate-ink">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-10 max-w-md text-[0.9375rem] leading-relaxed text-slate-ink">
            Read our{" "}
            <Link href="/privacy-policy" className="font-medium text-navy underline underline-offset-4">
              Privacy Policy
            </Link>{" "}
            to see how we handle your details.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="rounded-2xl border border-line bg-white p-6 sm:p-10 lg:p-12">
            <CareerForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
