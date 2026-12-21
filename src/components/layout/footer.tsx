import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { loanProducts } from "@/lib/content";
import { navLinks, site } from "@/lib/site";
import { Logo } from "./logo";
import { ShareLinks } from "./share-links";

const linkClass =
  "inline-block py-1 text-slate-ink underline-offset-4 transition-colors hover:text-navy hover:underline";

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-3 text-base font-semibold text-navy">{title}</h2>
      {children}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="overflow-hidden bg-mist">
      <Reveal className="shell pt-20 pb-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_0.8fr_1.1fr_1.5fr]">
          <div className="max-w-sm">
            <Logo className="w-36" sizes="144px" />
            <p className="mt-6 leading-relaxed text-slate-ink">
              SVL Finance makes financial support simple, accessible and reliable by connecting people
              with banks and NBFCs, and guiding them along the way.
            </p>
          </div>

          <Column title="Company">
            <ul>
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className={linkClass}>
                  Contact Us
                </Link>
              </li>
            </ul>
          </Column>

          <Column title="Services">
            <ul>
              {loanProducts.slice(0, 5).map((s) => (
                <li key={s.title}>
                  <Link href="/services#loans" className={linkClass}>
                    {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services#insurance" className={linkClass}>
                  Insurance
                </Link>
              </li>
              <li>
                <Link href="/about#branches" className={linkClass}>
                  Our branches
                </Link>
              </li>
              <li>
                <Link href="/about/leadership" className={linkClass}>
                  Leadership
                </Link>
              </li>
            </ul>
          </Column>

          <Column title="Contact">
            <address className="not-italic text-slate-ink">
              <a href={site.phoneHref} className={linkClass}>
                {site.phone}
              </a>
              <br />
              <a href={`mailto:${site.email}`} className={linkClass}>
                {site.email}
              </a>
              <p className="mt-2 leading-relaxed">
                {site.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <p className="mt-3">{site.hours}</p>
            </address>
            <ul className="mt-4 flex flex-wrap gap-x-5">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer me"
                    className={`${linkClass} font-medium`}
                  >
                    {s.label}
                    <span className="sr-only"> (SVL Finance on {s.label}, opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </Column>
        </div>

        <div className="mt-12">
          <ShareLinks />
        </div>

        <div className="mt-8 border-t border-line pt-8 text-sm text-slate-ink">
          <p className="max-w-3xl leading-relaxed">
            SVL Finance is a facilitator between customers and financial institutions. It does not lend
            money directly, and decisions rest with the partner bank or NBFC.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-between">
            <p>© 2026 {site.legalName} All rights reserved.</p>
            <ul className="flex gap-6">
              <li>
                <Link href="/privacy-policy" className="underline-offset-4 hover:text-navy hover:underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="underline-offset-4 hover:text-navy hover:underline">
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
