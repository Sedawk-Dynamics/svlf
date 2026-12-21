"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, CircleCheck, LoaderCircle, Mail, MessageCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactValues } from "@/lib/contact-schema";
import { insuranceServices, loanProducts } from "@/lib/content";
import { partners } from "@/lib/partners";
import { site } from "@/lib/site";
import { submitToWeb3Forms } from "@/lib/web3forms";

const fieldClass = "h-13 rounded-xl bg-white px-4 text-base md:text-base";
const serviceNames = new Set<string>([...loanProducts, ...insuranceServices].map((s) => s.title));

function fallbackLinks(v: ContactValues) {
  const text = `Name: ${v.name}\nPhone: ${v.phone}\nEmail: ${v.email}\n\n${v.message}`;
  return {
    mail: `mailto:${site.email}?subject=${encodeURIComponent(`Enquiry from ${v.name}`)}&body=${encodeURIComponent(text)}`,
    whatsapp: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`,
  };
}

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent" | "failed">("idle");
  const [unsent, setUnsent] = useState<ContactValues | null>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", phone: "", email: "", message: "", website: "" },
  });

  // "Enquire now" links here with ?service=<service name> (services) or ?partner=<slug> (partners page).
  useEffect(() => {
    if (getValues("message")) return;
    const params = new URLSearchParams(window.location.search);
    const service = params.get("service");
    const partner = partners.find((p) => p.slug === params.get("partner"));
    if (service && serviceNames.has(service)) {
      setValue("message", `I would like to know more about ${service}.`);
    } else if (partner) {
      const options = partner.kind === "lending" ? "loan" : "insurance";
      setValue("message", `I would like to know about ${options} options with ${partner.name}.`);
    }
  }, [getValues, setValue]);

  useEffect(() => {
    if (status !== "idle") statusRef.current?.focus();
  }, [status]);

  async function onSubmit(values: ContactValues) {
    setStatus("idle");
    try {
      // The hidden "website" field is only ever filled in by bots: drop those quietly.
      if (!values.website) {
        await submitToWeb3Forms({
          subject: `New Website Enquiry – ${values.name}`,
          from_name: `${site.name} website`,
          replyto: values.email,
          Name: values.name,
          Phone: values.phone,
          Email: values.email,
          Message: values.message,
          Page: window.location.href,
        });
      }
      reset();
      setUnsent(null);
      setStatus("sent");
    } catch {
      setUnsent(values);
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="py-10 outline-none">
        <CircleCheck className="size-12 text-[#b97506]" strokeWidth={1.5} aria-hidden />
        <h2 className="mt-6 text-3xl font-semibold tracking-tight">Your message has been sent</h2>
        <p className="mt-3 max-w-md text-lg leading-relaxed text-slate-ink">
          Thank you for getting in touch. Our working hours are {site.hours}.
        </p>
        <Button size="xl" variant="outline" className="mt-8 border-navy/25" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  const aria = (name: keyof ContactValues) => ({
    id: name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const error = (name: keyof ContactValues) =>
    errors[name] && (
      <p id={`${name}-error`} className="text-sm font-medium text-destructive">
        {errors[name]?.message}
      </p>
    );
  const links = unsent && fallbackLinks(unsent);

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative grid gap-6">
      <div className="grid gap-2">
        <Label htmlFor="name" className="text-base">Full name</Label>
        <Input {...register("name")} {...aria("name")} autoComplete="name" className={fieldClass} />
        {error("name")}
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="grid content-start gap-2">
          <Label htmlFor="phone" className="text-base">Phone</Label>
          <Input {...register("phone")} {...aria("phone")} type="tel" autoComplete="tel" className={fieldClass} />
          {error("phone")}
        </div>
        <div className="grid content-start gap-2">
          <Label htmlFor="email" className="text-base">Email</Label>
          <Input {...register("email")} {...aria("email")} type="email" autoComplete="email" className={fieldClass} />
          {error("email")}
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="message" className="text-base">Message</Label>
        <Textarea
          {...register("message")}
          {...aria("message")}
          rows={6}
          className="min-h-40 rounded-xl bg-white px-4 py-3 text-base md:text-base"
        />
        {error("message")}
      </div>
      <div aria-hidden className="sr-only">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" {...register("website")} tabIndex={-1} autoComplete="off" />
      </div>

      {status === "failed" && links && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="rounded-xl bg-gold/15 p-5 outline-none">
          <p className="flex gap-3 font-medium">
            <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden />
            Your message was not sent. You can send the same message by WhatsApp or email instead.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 sm:pl-8">
            <a
              href={links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ className: "h-11 rounded-full px-5" })}
            >
              <MessageCircle /> Send by WhatsApp
            </a>
            <a
              href={links.mail}
              className={buttonVariants({ variant: "outline", className: "h-11 rounded-full border-navy/25 px-5" })}
            >
              <Mail /> Send by email
            </a>
          </div>
        </div>
      )}

      <Button type="submit" size="xl" disabled={isSubmitting} className="justify-self-start">
        {isSubmitting && <LoaderCircle className="animate-spin" />}
        {isSubmitting ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
