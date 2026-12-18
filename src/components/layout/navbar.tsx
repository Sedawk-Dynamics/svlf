"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import { navLinks } from "@/lib/site";
import { Logo } from "./logo";
import { MobileNavigation } from "./mobile-navigation";

function useActiveSection(pathname: string) {
  const [active, setActive] = useState("home");

  useEffect(() => {
    if (pathname !== "/") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    navLinks.forEach(({ section }) => {
      const el = document.getElementById(section);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);

  if (pathname === "/") return active;
  if (pathname.startsWith("/about")) return "about";
  return navLinks.find((link) => link.href === pathname)?.section ?? "";
}

export function Navbar() {
  const pathname = usePathname();
  const active = useActiveSection(pathname);
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500",
        scrolled ? "border-line bg-white/94 backdrop-blur-xl" : "border-transparent bg-transparent",
      )}
    >
      <div
        className={cn(
          "shell flex items-center justify-between gap-6 transition-[height] duration-500",
          scrolled ? "h-18" : "h-24",
        )}
      >
        <Logo
          className={cn("transition-[width] duration-500", scrolled ? "w-18" : "w-20 lg:w-25")}
        />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center xl:gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active === link.section ? "true" : undefined}
                  className={cn(
                    "relative block rounded-full px-3 py-2.5 text-[0.9375rem] font-medium whitespace-nowrap transition-colors xl:px-4",
                    active === link.section ? "text-navy" : "text-slate-ink hover:text-navy",
                  )}
                >
                  {link.label}
                  {active === link.section && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-gold xl:inset-x-4"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className={cn(buttonVariants({ size: "xl" }), "hidden h-11 px-6 text-[0.9375rem] sm:inline-flex")}
          >
            Contact Us
          </Link>
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}
