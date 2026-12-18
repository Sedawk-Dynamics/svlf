"use client";

import { BriefcaseBusiness, Crown, MapPin, Network, UserRound, Users } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "cn";
import { Reveal } from "@/components/motion/reveal";
import { hierarchy, type Member } from "@/lib/site";

const icons = { crown: Crown, briefcase: BriefcaseBusiness, network: Network, users: Users };

const level = (i: number) => String(i + 1).padStart(2, "0");

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
}

function Avatar({ member }: { member: Member }) {
  return (
    <div className="relative size-16 shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-navy to-navy-deep ring-4 ring-mist">
      {member.photo ? (
        <Image src={member.photo} alt={member.name} fill sizes="64px" className="object-cover object-top" />
      ) : (
        <span aria-hidden className="grid size-full place-items-center font-heading text-xl font-semibold text-gold">
          {initials(member.name)}
        </span>
      )}
    </div>
  );
}

function MemberCard({ member }: { member: Member }) {
  const [open, setOpen] = useState(false);
  const [clamped, setClamped] = useState(false);
  const bioRef = useRef<HTMLParagraphElement>(null);

  // Offer "Read more" only when the bio is actually cut off.
  useEffect(() => {
    const el = bioRef.current;
    if (!el) return;
    const measure = () => {
      if (!el.classList.contains("line-clamp-2")) return;
      setClamped(el.scrollHeight > el.clientHeight + 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="h-full rounded-2xl border border-line bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_18px_36px_-18px_rgb(20_48_85/0.35)]">
      <div className="flex items-center gap-4">
        <Avatar member={member} />
        <div className="min-w-0">
          <p className="text-lg leading-snug font-semibold tracking-tight">{member.name}</p>
          <p className="mt-0.5 text-sm font-medium text-gold-deep">{member.role}</p>
        </div>
      </div>
      {member.location && (
        <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1 text-sm text-slate-ink">
          <MapPin aria-hidden className="size-3.5" />
          {member.location}
        </p>
      )}
      {member.bio && (
        <div className="mt-4 border-t border-line pt-4">
          <p ref={bioRef} className={cn("text-sm leading-relaxed text-slate-ink", !open && "line-clamp-2")}>
            {member.bio}
          </p>
          {(clamped || open) && (
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="mt-2 rounded text-sm font-semibold text-navy underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {open ? "Show less" : "Read more"}
          </button>
          )}
        </div>
      )}
    </div>
  );
}

export function LeadershipHierarchy() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 60%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  // Highlight the level currently in the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number(e.target.getAttribute("data-index")));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    listRef.current?.querySelectorAll("[data-index]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-labelledby="hierarchy-heading" className="bg-mist pb-24 lg:pb-32">
      <h2 id="hierarchy-heading" className="sr-only">
        Leadership hierarchy
      </h2>

      <div className="sticky top-18 z-30 border-y border-line bg-mist/90 backdrop-blur-xl">
        <nav aria-label="Jump to a level" className="shell">
          <ul className="-mx-1 flex gap-1 overflow-x-auto py-3 [scrollbar-width:none]">
            {hierarchy.map((tier, i) => (
              <li key={tier.title} className="shrink-0">
                <a
                  href={`#level-${i + 1}`}
                  aria-current={active === i ? "location" : undefined}
                  className={cn(
                    "relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    active === i ? "text-white" : "text-slate-ink hover:bg-white hover:text-navy",
                  )}
                >
                  {active === i && (
                    <motion.span
                      layoutId="level-pill"
                      className="absolute inset-0 rounded-full bg-navy"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                  <span className={cn("relative tabular-nums", active === i ? "text-gold" : "opacity-60")}>
                    {level(i)}
                  </span>
                  <span className="relative">{tier.short}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="shell pt-14 lg:pt-20">
        <ol ref={listRef} className="relative">
          <div aria-hidden className="absolute top-8 bottom-0 left-6 w-0.5 rounded-full bg-line lg:left-8" />
          <motion.div
            aria-hidden
            style={{ scaleY: progress }}
            className="absolute top-8 bottom-0 left-6 w-0.5 origin-top rounded-full bg-gradient-to-b from-gold to-gold-deep lg:left-8"
          />

          {hierarchy.map((tier, i) => {
            const Icon = icons[tier.icon];
            const reached = active >= i;
            return (
              <li
                key={tier.title}
                id={`level-${i + 1}`}
                data-index={i}
                className="relative scroll-mt-40 pb-16 pl-18 last:pb-0 lg:pb-24 lg:pl-28"
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-0 left-0 grid size-12.5 place-items-center rounded-full border-2 transition-colors duration-500 lg:size-16.5",
                    reached ? "border-gold bg-navy text-gold" : "border-line bg-white text-slate-ink",
                  )}
                >
                  <Icon className="size-5 lg:size-7" strokeWidth={1.75} />
                </span>

                <Reveal>
                  <p className="text-xs font-semibold tracking-[0.2em] text-gold-deep uppercase lg:pt-1">
                    Level {level(i)}
                  </p>
                  <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-balance lg:text-[2rem]">
                    {tier.title}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {tier.roles.map((r) => (
                      <li
                        key={r}
                        className="rounded-full border border-navy/12 bg-white px-3 py-1 text-sm font-medium text-slate-ink"
                      >
                        {r}
                      </li>
                    ))}
                  </ul>
                </Reveal>

                {tier.members.length > 0 ? (
                  <ul
                    className={cn(
                      "mt-8 grid gap-4 sm:grid-cols-2",
                      tier.members.length % 4 === 0 ? "xl:grid-cols-4" : "xl:grid-cols-3",
                    )}
                  >
                    {tier.members.map((m, j) => (
                      <li key={m.name}>
                        <Reveal delay={j * 0.06} className="h-full">
                          <MemberCard member={m} />
                        </Reveal>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <Reveal className="mt-8 flex items-center gap-4 rounded-2xl border border-dashed border-navy/20 bg-white/60 p-5 text-slate-ink">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-mist">
                      <UserRound aria-hidden className="size-5" />
                    </span>
                    <p>Names for this level will be announced soon.</p>
                  </Reveal>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
