import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(80, "Use 80 characters or fewer"),
  phone: z
    .string()
    .trim()
    .regex(/^(?:\+?91[\s-]?|0)?[6-9]\d{4}[\s-]?\d{5}$/, "Enter a 10-digit Indian mobile number"),
  email: z.email("Enter an email address like name@example.com").max(120),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more, at least 10 characters")
    .max(2000, "Use 2,000 characters or fewer"),
  /** Honeypot: hidden from people, filled in by bots. */
  website: z.string().max(200).optional(),
});

export type ContactValues = z.infer<typeof contactSchema>;
