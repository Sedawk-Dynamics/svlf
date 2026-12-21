import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you are looking for may have moved. Find loans, insurance, our branches and contact details on SVL Finance.",
  robots: { index: false, follow: true },
};

const shortcuts = [
  { label: "Loans and insurance", href: "/services" },
  { label: "Our branches", href: "/about#branches" },
  { label: "Our partners", href: "/partners" },
  { label: "Contact us", href: "/contact" },
];

export default function NotFound() {
  return (
    <section className="shell grid min-h-[80svh] content-center justify-items-start pt-32 pb-24">
      <h1 className="text-5xl font-bold tracking-[-0.04em] lg:text-7xl">We can’t find that page</h1>
      <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-ink">
        The page may have moved, or the address may be mistyped. These links may help:
      </p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {shortcuts.map((s) => (
          <li key={s.href}>
            <Link
              href={s.href}
              className="inline-block rounded-full border border-line bg-white px-4 py-2 font-medium text-navy transition hover:border-gold"
            >
              {s.label}
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/" className={buttonVariants({ size: "xl", className: "mt-9" })}>
        Go to the homepage
      </Link>
    </section>
  );
}
