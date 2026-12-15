import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="shell grid min-h-[80svh] content-center justify-items-start pt-32 pb-24">
      <h1 className="text-5xl font-bold tracking-[-0.04em] lg:text-7xl">We can’t find that page</h1>
      <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-ink">
        The page may have moved, or the address may be mistyped.
      </p>
      <Link href="/" className={buttonVariants({ size: "xl", className: "mt-9" })}>
        Go to the homepage
      </Link>
    </section>
  );
}
