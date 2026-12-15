"use client";

import { motion } from "motion/react";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** `mask` wipes upwards: use it for images. */
  variant?: "rise" | "mask";
};

export function Reveal({ children, className, delay = 0, variant = "rise" }: Props) {
  const mask = variant === "mask";
  return (
    <motion.div
      data-reveal
      className={className}
      initial={mask ? { clipPath: "inset(18% 0% 0% 0%)", opacity: 0 } : { y: 28, opacity: 0 }}
      whileInView={mask ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 } : { y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: mask ? 1.2 : 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
