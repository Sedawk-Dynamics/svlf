"use client";

import { MapPin } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { cn } from "cn";
import { branches } from "@/lib/site";

/** District switcher with the branch locations in each district. */
export function BranchExplorer() {
  const [active, setActive] = useState(0);
  const district = branches[active];

  return (
    <div className="rounded-3xl border border-line bg-mist p-4 sm:p-6">
      <div role="tablist" aria-label="Districts" className="flex gap-2 rounded-2xl bg-white p-1.5 ring-1 ring-line">
        {branches.map((b, i) => (
          <button
            key={b.district}
            type="button"
            role="tab"
            id={`district-tab-${i}`}
            aria-selected={active === i}
            aria-controls="district-panel"
            onClick={() => setActive(i)}
            className={cn(
              "relative flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-semibold transition-colors",
              active === i ? "text-navy-deep" : "text-slate-ink hover:text-navy",
            )}
          >
            {active === i && (
              <motion.span
                layoutId="district-pill"
                className="absolute inset-0 rounded-xl bg-gold"
                transition={{ type: "spring", stiffness: 380, damping: 34 }}
              />
            )}
            <span className="relative">{b.district}</span>
            <span
              className={cn(
                "relative rounded-full px-2 py-0.5 text-xs tabular-nums",
                active === i ? "bg-navy text-gold-light" : "bg-mist text-slate-ink",
              )}
            >
              {b.places.length}
            </span>
          </button>
        ))}
      </div>

      <div id="district-panel" role="tabpanel" aria-labelledby={`district-tab-${active}`} className="mt-5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul
            key={district.district}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 gap-2 sm:grid-cols-3"
          >
            {district.places.map((place, i) => (
              <motion.li
                key={place}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: Math.min(i * 0.02, 0.3), duration: 0.25 }}
                className="group flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-[0.9375rem] font-medium ring-1 ring-line transition hover:-translate-y-0.5 hover:ring-gold"
              >
                <MapPin aria-hidden className="size-4 shrink-0 text-gold transition-colors group-hover:text-gold-deep" />
                <span className="truncate">{place}</span>
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}
