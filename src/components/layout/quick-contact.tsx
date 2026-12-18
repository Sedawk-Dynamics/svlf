"use client";

import { MessageCircle, Phone } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { site } from "@/lib/site";

const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello SVL Finance, I would like some help.")}`;

const button =
  "group relative grid size-13 place-items-center rounded-full shadow-[0_12px_28px_-10px_rgb(12_33_64/0.55)] transition-transform duration-300 hover:scale-105 focus-visible:scale-105 sm:size-14";

const tip =
  "pointer-events-none absolute right-full mr-3 hidden rounded-full bg-navy-deep px-3 py-1.5 text-sm font-medium whitespace-nowrap text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 sm:block";

/** Floating WhatsApp and call buttons that appear once the visitor scrolls. */
export function QuickContact() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 500));

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.3 }}
          className="fixed right-4 bottom-4 z-40 flex flex-col gap-3 sm:right-6 sm:bottom-6"
        >
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            className={`${button} bg-[#25d366] text-white`}
          >
            <span className={tip}>Chat on WhatsApp</span>
            <MessageCircle aria-hidden className="size-6" />
          </a>
          <a href={site.phoneHref} aria-label={`Call us on ${site.phone}`} className={`${button} bg-gold text-navy-deep`}>
            <span className={tip}>Call {site.phone}</span>
            <Phone aria-hidden className="size-6" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
