"use client";

import { Share2 } from "lucide-react";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { site } from "@/lib/site";

const noop = () => () => {};

const linkClass =
  "grid size-9 place-items-center rounded-full bg-white text-navy ring-1 ring-line transition hover:bg-navy hover:text-white hover:ring-navy";

/** Simple brand marks, 24×24. */
const icons = {
  WhatsApp:
    "M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.2c5.46 0 9.91-4.45 9.91-9.91A9.86 9.86 0 0 0 12.04 2Zm5.8 14.05c-.24.68-1.42 1.3-1.95 1.35-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.92-4.66-4.1-.13-.18-1.1-1.47-1.1-2.8 0-1.33.7-1.98.95-2.25.24-.27.53-.34.71-.34l.51.01c.16 0 .38-.06.6.46.23.54.77 1.87.84 2 .07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.56.16.27.71 1.17 1.52 1.9 1.05.93 1.93 1.22 2.2 1.36.27.14.43.11.59-.07.16-.18.68-.79.86-1.07.18-.27.36-.23.61-.14.25.09 1.58.75 1.85.88.27.14.45.2.52.32.07.11.07.66-.17 1.33Z",
  Facebook:
    "M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14A28 28 0 0 0 14.64 2C11.93 2 10 3.66 10 6.7v2.8H7v4h3V22h4v-8.5Z",
  X: "M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.2h1.7L7.4 4.73H5.58l11.1 14.47Z",
  LinkedIn:
    "M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68Z",
} as const;

/** Share the current page on WhatsApp, Facebook, X or LinkedIn, or with the phone's own share sheet. */
export function ShareLinks() {
  const pathname = usePathname();
  // False on the server and during hydration, then whether the browser supports the Web Share API.
  const canShare = useSyncExternalStore(noop, () => "share" in navigator, () => false);

  const url = `${site.url}${pathname === "/" ? "" : pathname}`;
  const text = `${site.name}: loans and insurance guidance in Rajasthan`;
  const u = encodeURIComponent(url);

  const targets: { label: keyof typeof icons; href: string }[] = [
    { label: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}` },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { label: "X", href: `https://x.com/intent/post?url=${u}&text=${encodeURIComponent(text)}` },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm font-medium text-slate-ink">Share this page</span>
      {targets.map((t) => (
        <a
          key={t.label}
          href={t.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${t.label} (opens in a new tab)`}
          className={linkClass}
        >
          <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="size-4">
            <path d={icons[t.label]} />
          </svg>
        </a>
      ))}
      {canShare && (
        <button
          type="button"
          aria-label="Share using your device"
          onClick={() => navigator.share({ title: document.title, url }).catch(() => {})}
          className={linkClass}
        >
          <Share2 aria-hidden className="size-4" />
        </button>
      )}
    </div>
  );
}
