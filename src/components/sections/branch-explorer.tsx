"use client";

import { Building2, Clock, MapPin, Navigation, Phone } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "cn";
import { branchDistrict, branches, site, type Branch } from "@/lib/site";

const hub = branches.find((b) => b.headOffice) ?? branches[0];
const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.join(" "))}`;

function whatsappHref(branch: Branch) {
  const text = branch.headOffice
    ? `Hello SVL Finance, I would like to visit your head office in ${branch.name}.`
    : `Hello SVL Finance, I would like to visit your ${branch.name} branch. Could you share the address?`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

function WhatsAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.2h.01c5.46 0 9.91-4.45 9.91-9.91A9.86 9.86 0 0 0 12.04 2Zm5.8 14.05c-.24.68-1.42 1.3-1.95 1.35-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.92-4.66-4.1-.13-.18-1.1-1.47-1.1-2.8 0-1.33.7-1.98.95-2.25.24-.27.53-.34.71-.34l.51.01c.16 0 .38-.06.6.46.23.54.77 1.87.84 2 .07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.56.16.27.71 1.17 1.52 1.9 1.05.93 1.93 1.22 2.2 1.36.27.14.43.11.59-.07.16-.18.68-.79.86-1.07.18-.27.36-.23.61-.14.25.09 1.58.75 1.85.88.27.14.45.2.52.32.07.11.07.66-.17 1.33Z" />
    </svg>
  );
}

/** Map of every branch in the district, with contact actions for the one selected. */
export function BranchExplorer() {
  const [active, setActive] = useState(hub.name);
  const reduce = useReducedMotion();
  const branch = branches.find((b) => b.name === active) ?? hub;

  return (
    <div className="relative overflow-hidden rounded-3xl bg-navy-deep p-3 text-white shadow-[0_30px_60px_-30px_rgb(12_33_64/0.6)] sm:p-5">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-24 size-80 rounded-full bg-[radial-gradient(circle,rgb(240_174_25/0.28),transparent_65%)]"
      />

      <div className="relative flex flex-wrap items-center justify-between gap-2 px-2 pt-1 pb-3 sm:px-1">
        <p className="flex items-center gap-2 font-heading text-lg font-semibold tracking-tight">
          <MapPin aria-hidden className="size-5 text-gold" />
          {branchDistrict} district
          <span className="rounded-full bg-gold px-2 py-0.5 text-xs font-bold text-navy-deep tabular-nums">
            {branches.length} branches
          </span>
        </p>
        <p className="text-sm text-white/60">Tap a branch to get in touch</p>
      </div>

      {/* Map */}
      <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-navy ring-1 ring-white/10 sm:aspect-[16/10]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.09)_1px,transparent_1.6px)] bg-[size:18px_18px]"
        />
        <svg
          aria-hidden
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 size-full"
        >
          {branches
            .filter((b) => b !== hub)
            .map((b) => (
              <line
                key={b.name}
                x1={hub.map.x}
                y1={hub.map.y}
                x2={b.map.x}
                y2={b.map.y}
                stroke="rgb(255 255 255 / 0.22)"
                strokeWidth={1.25}
                strokeDasharray="4 5"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          {branch !== hub && (
            <motion.line
              key={branch.name}
              x1={hub.map.x}
              y1={hub.map.y}
              x2={branch.map.x}
              y2={branch.map.y}
              stroke="var(--color-gold)"
              strokeWidth={2.5}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          )}
        </svg>

        <span aria-hidden className="absolute top-3 right-3 grid size-8 place-items-center rounded-full text-[0.6875rem] font-bold text-white/50 ring-1 ring-white/15">
          N
        </span>
        <span aria-hidden className="absolute bottom-2.5 left-3 text-[0.6875rem] text-white/40">
          Not to scale
        </span>

        <div role="group" aria-label={`Branches in ${branchDistrict} district`}>
          {branches.map((b) => {
            const selected = b.name === active;
            return (
              <button
                key={b.name}
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(b.name)}
                style={{ left: `${b.map.x}%`, top: `${b.map.y}%` }}
                className={cn(
                  "group absolute flex -translate-x-1/2 flex-col items-center gap-1.5 rounded-xl p-1 outline-none focus-visible:ring-2 focus-visible:ring-gold-light",
                  // Puts the centre of the pin, not the button, on the map point.
                  b.headOffice ? "-translate-y-[1.375rem]" : "-translate-y-[1.125rem]",
                )}
              >
                <span className="relative grid place-items-center">
                  {selected && (
                    <span className="absolute inset-0 animate-ping rounded-full bg-gold/60 motion-reduce:animate-none" />
                  )}
                  <span
                    className={cn(
                      "relative grid place-items-center rounded-full ring-4 transition duration-300",
                      b.headOffice ? "size-9" : "size-7",
                      selected
                        ? "bg-gold text-navy-deep ring-gold/30"
                        : "bg-white text-navy ring-white/15 group-hover:scale-110 group-hover:ring-gold/40",
                    )}
                  >
                    {b.headOffice ? (
                      <Building2 aria-hidden className="size-4.5" />
                    ) : (
                      <MapPin aria-hidden className="size-3.5" />
                    )}
                  </span>
                </span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-xs font-semibold whitespace-nowrap transition-colors sm:text-[0.8125rem]",
                    selected ? "bg-white text-navy-deep" : "bg-navy-deep/70 text-white group-hover:bg-navy-deep",
                  )}
                >
                  {b.name}
                  {b.headOffice && <span className="sr-only"> (head office)</span>}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected branch */}
      <div aria-live="polite" className="relative mt-3">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={branch.name}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="rounded-2xl bg-white p-4 text-navy-deep sm:p-5"
          >
            <div className="flex items-start gap-3.5">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold-deep">
                {branch.headOffice ? (
                  <Building2 aria-hidden className="size-6" />
                ) : (
                  <MapPin aria-hidden className="size-6" />
                )}
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-heading text-xl font-semibold tracking-tight">{branch.name}</h3>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-xs font-semibold",
                      branch.headOffice ? "bg-navy text-gold-light" : "bg-mist text-navy",
                    )}
                  >
                    {branch.headOffice ? "Head office" : "Branch"}
                  </span>
                </div>
                {branch.headOffice ? (
                  <>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-ink">{site.address.join(" ")}</p>
                    <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate-ink">
                      <Clock aria-hidden className="size-4 shrink-0 text-gold-deep" />
                      {site.hours}
                    </p>
                  </>
                ) : (
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-ink">
                    Our {branch.name} team serves customers in and around {branch.name}. Message us and we will
                    share the branch address and help you plan your visit.
                  </p>
                )}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={whatsappHref(branch)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#25d366] px-4 text-sm font-semibold text-white transition hover:bg-[#1fb757]"
              >
                <WhatsAppIcon className="size-4" />
                WhatsApp
              </a>
              <a
                href={site.phoneHref}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-gold px-4 text-sm font-semibold text-navy-deep transition hover:bg-gold-light"
              >
                <Phone aria-hidden className="size-4" />
                Call {site.phone}
              </a>
              {branch.headOffice && (
                <a
                  href={mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-navy/20 px-4 text-sm font-semibold text-navy transition hover:border-navy hover:bg-mist"
                >
                  <Navigation aria-hidden className="size-4" />
                  Directions
                </a>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
