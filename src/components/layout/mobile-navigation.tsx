"use client";

import { Menu, Phone } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { cn } from "cn";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navLinks, site } from "@/lib/site";

export function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button variant="ghost" className="size-11 rounded-full lg:hidden" aria-label="Open menu" />}
      >
        <Menu className="size-6" />
      </SheetTrigger>
      <SheetContent className="gap-0 overflow-y-auto bg-white px-6 pt-20 pb-8 data-[side=right]:w-full data-[side=right]:sm:max-w-md [&_[data-slot=sheet-close]]:top-5 [&_[data-slot=sheet-close]]:right-4 [&_[data-slot=sheet-close]]:size-11">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetDescription className="sr-only">Site navigation</SheetDescription>
        <nav aria-label="Mobile">
          <ul>
            {navLinks.map((link, i) => (
              <motion.li
                key={link.href}
                initial={{ opacity: 0, x: 32 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="border-b border-line"
              >
                <Link
                  href={link.href}
                  onClick={close}
                  className="block py-4 font-heading text-[1.75rem] font-semibold tracking-tight text-navy"
                >
                  {link.label}
                </Link>
              </motion.li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto grid gap-3 pt-10">
          <Link href="/contact" onClick={close} className={buttonVariants({ size: "xl" })}>
            Contact Us
          </Link>
          <a href={site.phoneHref} className={cn(buttonVariants({ size: "xl", variant: "outline" }))}>
            <Phone /> {site.phone}
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
}
