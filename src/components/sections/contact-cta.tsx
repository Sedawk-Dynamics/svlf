"use client";

import { ArrowRight, ArrowUpRight, CircleCheck, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { cn } from "cn";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { branchCount, site } from "@/lib/site";

const PETAL = "M0 0 C-228 -180 -264 -520 0 -956 C264 -520 228 -180 0 0Z";

const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  "Hello SVL Finance, I would like to talk to your team.",
)}`;
const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.join(" "))}`;

const channels = [
  { icon: Phone, label: "Call us", value: site.phone, href: site.phoneHref },
  { icon: MessageCircle, label: "WhatsApp", value: "Chat with our team", href: whatsappHref, external: true },
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: MapPin, label: "Visit us", value: "Nohar, Hanumangarh, Rajasthan", href: mapsHref, external: true },
];

const assurances = ["Doorstep service", "Multiple banks and NBFCs", `${branchCount} branches in Rajasthan`];

/** Closing call to action: headline and buttons, beside a card with every way to reach us. */
export function ContactCTA({ compact = false }: { compact?: boolean }) {
  const reduced = useReducedMotion();
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-navy-deep text-white">
      {/* The lotus as line work, opening as the section arrives */}
      <svg
        aria-hidden
        viewBox="-1000 -1000 2000 1000"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 size-full"
        fill="none"
      >
        {[0, 18, -18, 36, -36, 54, -54, 72, -72].map((angle, i) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <motion.path
              d={PETAL}
              stroke="#f0ae19"
              strokeWidth={2}
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.3 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={reduced ? { duration: 0 } : { duration: 2.4, delay: i * 0.07, ease: [0.3, 0, 0.1, 1] }}
            />
          </g>
        ))}
      </svg>
      {/* Keep the text side calm, and warm the card side with a gold glow */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(70%_90%_at_25%_50%,var(--color-navy-deep)_45%,transparent)]"
      />
      <div
        aria-hidden
        className="drift pointer-events-none absolute -top-40 -right-32 size-[34rem] rounded-full bg-[radial-gradient(circle,rgb(240_174_25/0.28),transparent_65%)]"
      />

      <div
        className={cn(
          "shell relative grid items-center gap-x-12 gap-y-12 lg:grid-cols-12 xl:gap-x-16",
          compact ? "py-16 lg:py-20" : "py-20 lg:py-28",
        )}
      >
        <Reveal className="lg:col-span-6 xl:col-span-7">
          <Eyebrow tone="dark">Get in touch</Eyebrow>
          <h2
            id="cta-title"
            className={cn(
              "mt-4 font-bold tracking-[-0.04em]",
              compact ? "text-[clamp(2rem,4vw,3.25rem)]" : "text-[clamp(2.25rem,4.6vw,4rem)]",
              // After the size: cn drops a line-height that comes before a font size.
              "leading-[1.05]",
            )}
          >
            Let’s build smarter financial outcomes <span className="text-gold">together.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
            Tell us what you are working towards. Our team will listen and talk you through the next step.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/contact" className={cn(buttonVariants({ size: "xl", variant: "gold" }), "group")}>
              Contact Us
              <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ size: "xl", variant: "onDark" })}
            >
              <MessageCircle /> WhatsApp us
            </a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-[0.9375rem] text-white/80">
            {assurances.map((a) => (
              <li key={a} className="flex items-center gap-2">
                <CircleCheck aria-hidden className="size-4.5 text-gold" />
                {a}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-6 xl:col-span-5">
          <div className="max-w-xl rounded-3xl bg-white p-5 text-navy lg:max-w-none shadow-[0_40px_80px_-40px_rgb(0_0_0/0.7)] sm:p-7">
            <p className="font-heading text-xl font-semibold tracking-tight">Reach us your way</p>
            <ul className="mt-3 divide-y divide-line">
              {channels.map(({ icon: Icon, label, value, href, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group -mx-2 flex items-center gap-4 rounded-xl px-2 py-3.5 transition-colors hover:bg-mist"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold-deep transition-colors duration-300 group-hover:bg-gold group-hover:text-navy-deep">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm text-slate-ink">{label}</span>
                      <span className="block font-semibold break-words">{value}</span>
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 shrink-0 text-slate-ink/40 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-deep"
                    />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 flex items-center gap-2.5 rounded-xl bg-mist px-4 py-3 text-sm text-slate-ink">
              <Clock aria-hidden className="size-4 shrink-0 text-gold-deep" />
              {site.hours}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
