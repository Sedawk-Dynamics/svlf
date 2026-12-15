import Image from "next/image";
import Link from "next/link";
import { cn } from "cn";

export function Logo({ className, sizes = "112px" }: { className?: string; sizes?: string }) {
  return (
    <Link href="/" aria-label="SVL Finance, home" className="inline-block shrink-0 rounded-sm">
      <Image
        src="/svl-logo.png"
        alt="SVL Finance"
        width={900}
        height={672}
        sizes={sizes}
        loading="eager"
        className={cn("h-auto w-20", className)}
      />
    </Link>
  );
}
