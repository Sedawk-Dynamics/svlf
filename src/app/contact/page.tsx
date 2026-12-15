import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/sections/contact-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact SVL Finance in Nohar, Rajasthan. Call ${site.phone}, email ${site.email} or send a message.`,
};

const link = "underline-offset-4 hover:underline";

const details = [
  {
    icon: Phone,
    label: "Phone",
    value: (
      <a className={link} href={site.phoneHref}>
        {site.phone}
      </a>
    ),
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: (
      <a className={link} href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
        {site.phone}
      </a>
    ),
  },
  {
    icon: Mail,
    label: "Email",
    value: (
      <a className={link} href={`mailto:${site.email}`}>
        {site.email}
      </a>
    ),
  },
  { icon: Clock, label: "Working hours", value: site.hours },
  {
    icon: MapPin,
    label: "Office",
    value: site.address.map((line) => (
      <span key={line} className="block">
        {line}
      </span>
    )),
  },
];

export default function ContactPage() {
  return (
    <section className="bg-[linear-gradient(180deg,#fff,var(--color-mist))] pt-36 pb-24 lg:pt-48 lg:pb-36">
      <div className="shell grid gap-x-20 gap-y-16 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <h1 className="text-[clamp(2.75rem,5.4vw,4.75rem)] leading-[1.02] font-bold tracking-[-0.045em]">
            Talk to our team
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-ink">
            Call, visit or send a message. We will listen first, then explain what we can do.
          </p>
          <dl className="mt-12 space-y-6">
            {details.map(({ icon: Icon, label, value }) => (
              <div key={label} className="relative pl-11">
                <dt className="text-[0.9375rem] text-slate-ink">
                  <Icon className="absolute top-0.5 left-0 size-6 text-[#b97506]" strokeWidth={1.5} aria-hidden />
                  {label}
                </dt>
                <dd className="mt-0.5 text-lg font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="rounded-2xl border border-line bg-white p-6 sm:p-10 lg:p-12">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
