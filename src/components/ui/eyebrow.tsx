import { cn } from "cn";

type Tone = "light" | "dark" | "onGold";

/** Small uppercase label with a gold rule, used above section headings. */
export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "flex w-fit items-center gap-2 font-sans text-sm font-semibold tracking-[0.16em] uppercase",
        tone === "light" && "text-gold-deep",
        tone === "dark" && "text-gold-light",
        tone === "onGold" && "text-navy-deep",
        className,
      )}
    >
      <span aria-hidden className={cn("h-0.5 w-6 rounded-full", tone === "onGold" ? "bg-navy-deep" : "bg-gold")} />
      {children}
    </span>
  );
}
