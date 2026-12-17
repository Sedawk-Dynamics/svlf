"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, CircleCheck, LoaderCircle, Mail } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { careerSchema, type CareerValues } from "@/lib/career-schema";
import { site } from "@/lib/site";

/**
 * Submissions go straight from the browser to Web3Forms (https://web3forms.com).
 * Set NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY to the client's access key. Its email
 * address decides where registrations are delivered.
 * File attachments are a paid Web3Forms feature: set
 * NEXT_PUBLIC_WEB3FORMS_FILE_UPLOADS=true only once the plan includes them.
 * Until then the form asks for a Google Drive link instead.
 */
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
const UPLOADS = process.env.NEXT_PUBLIC_WEB3FORMS_FILE_UPLOADS === "true";

const fieldClass = "h-13 rounded-xl bg-white px-4 text-base md:text-base";

async function submitToWeb3Forms(v: CareerValues) {
  if (!ACCESS_KEY) throw new Error("Web3Forms access key is not set");
  const file = UPLOADS ? v.resumeFile?.[0] : undefined;

  const data = new FormData();
  data.append("access_key", ACCESS_KEY);
  data.append("subject", `New Career Registration – ${v.name}`);
  data.append("from_name", `${site.name} website`);
  data.append("replyto", v.email);
  data.append("Candidate Name", v.name);
  data.append("Phone Number", v.phone);
  data.append("Email Address", v.email);
  data.append("Location", v.location);
  data.append("Resume PDF", file ? `Attached (${file.name})` : "Not provided");
  data.append("Resume Google Drive Link", v.resumeLink || "Not provided");
  if (file) data.append("attachment", file, file.name);
  if (v.botcheck) data.append("botcheck", "on");

  // No Content-Type header: the browser sets the multipart boundary itself.
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { Accept: "application/json" },
    body: data,
  });
  const json = (await res.json().catch(() => null)) as { success?: boolean } | null;
  if (!res.ok || !json?.success) throw new Error(`Web3Forms responded ${res.status}`);
}

function fallbackMail(v: CareerValues) {
  const text = [
    `Name: ${v.name}`,
    `Phone: ${v.phone}`,
    `Email: ${v.email}`,
    `Location: ${v.location}`,
    `Resume link: ${v.resumeLink || "attached"}`,
  ].join("\n");
  return `mailto:${site.email}?subject=${encodeURIComponent(`Career Registration – ${v.name}`)}&body=${encodeURIComponent(text)}`;
}

export function CareerForm() {
  const schema = useMemo(() => careerSchema(UPLOADS), []);
  const [status, setStatus] = useState<"idle" | "sent" | "failed">("idle");
  const [unsent, setUnsent] = useState<CareerValues | null>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CareerValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", phone: "", email: "", location: "", resumeLink: "", botcheck: false },
  });

  useEffect(() => {
    if (status !== "idle") statusRef.current?.focus();
  }, [status]);

  async function onSubmit(values: CareerValues) {
    setStatus("idle");
    try {
      await submitToWeb3Forms(values);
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
        <h2 className="mt-6 text-3xl font-semibold tracking-tight">Thank you, your details have been sent</h2>
        <p className="mt-3 max-w-md text-lg leading-relaxed text-slate-ink">
          Our team will review your profile and contact you if a suitable opportunity becomes available.
        </p>
        <Button size="xl" variant="outline" className="mt-8 border-navy/25" onClick={() => setStatus("idle")}>
          Submit another registration
        </Button>
      </div>
    );
  }

  type Field = Exclude<keyof CareerValues, "botcheck">;
  const hintId = (name: Field) => `${name}-hint`;
  const aria = (name: Field, hint = false) => ({
    id: name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby":
      [hint && hintId(name), errors[name] && `${name}-error`].filter(Boolean).join(" ") || undefined,
  });
  const error = (name: Field) =>
    errors[name] && (
      <p id={`${name}-error`} className="text-sm font-medium text-destructive">
        {errors[name]?.message}
      </p>
    );

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative grid gap-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Register your interest</h2>
        <p className="mt-2 text-slate-ink">All fields are required.</p>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="name" className="text-base">Full name</Label>
        <Input {...register("name")} {...aria("name")} autoComplete="name" className={fieldClass} />
        {error("name")}
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="grid content-start gap-2">
          <Label htmlFor="phone" className="text-base">Phone number</Label>
          <Input {...register("phone")} {...aria("phone")} type="tel" autoComplete="tel" className={fieldClass} />
          {error("phone")}
        </div>
        <div className="grid content-start gap-2">
          <Label htmlFor="email" className="text-base">Email address</Label>
          <Input {...register("email")} {...aria("email")} type="email" autoComplete="email" className={fieldClass} />
          {error("email")}
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="location" className="text-base">Location</Label>
        <Input
          {...register("location")}
          {...aria("location", true)}
          autoComplete="address-level2"
          className={fieldClass}
        />
        <p id={hintId("location")} className="text-sm text-slate-ink">Your town or city, for example Nohar.</p>
        {error("location")}
      </div>

      <fieldset className="grid gap-4 rounded-xl border border-line p-5 sm:p-6">
        <legend className="px-1 text-base font-medium">Resume / CV</legend>
        {UPLOADS && (
          <>
            <div className="grid gap-2">
              <Label htmlFor="resumeFile" className="text-base">Upload a PDF</Label>
              <input
                {...register("resumeFile")}
                {...aria("resumeFile", true)}
                type="file"
                accept="application/pdf,.pdf"
                className="block w-full cursor-pointer rounded-xl border border-input bg-white p-2 text-base text-slate-ink file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-navy file:px-4 file:py-2.5 sm:file:mr-4 sm:file:px-5 file:font-semibold file:text-white hover:file:bg-navy/85 aria-invalid:border-destructive"
              />
              <p id={hintId("resumeFile")} className="text-sm text-slate-ink">PDF only, up to 5 MB.</p>
              {error("resumeFile")}
            </div>
            <p className="flex items-center gap-3 text-sm font-medium text-slate-ink" aria-hidden>
              <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
            </p>
          </>
        )}
        <div className="grid gap-2">
          <Label htmlFor="resumeLink" className="text-base">Google Drive link</Label>
          <Input
            {...register("resumeLink")}
            {...aria("resumeLink", true)}
            type="url"
            inputMode="url"
            placeholder="https://drive.google.com/…"
            className={fieldClass}
          />
          <p id={hintId("resumeLink")} className="text-sm leading-relaxed text-slate-ink">
            Upload your resume to Google Drive, set sharing to “Anyone with the link”, then paste the link here.
          </p>
          {error("resumeLink")}
        </div>
      </fieldset>

      <div aria-hidden className="sr-only">
        <label htmlFor="botcheck">Leave this unticked</label>
        <input id="botcheck" type="checkbox" {...register("botcheck")} tabIndex={-1} autoComplete="off" />
      </div>

      {status === "failed" && unsent && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="rounded-xl bg-gold/15 p-5 outline-none">
          <p className="flex gap-3 font-medium">
            <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden />
            Your registration was not sent. Please try again, or email your details and resume to {site.email}.
          </p>
          <div className="mt-4 sm:pl-8">
            <a
              href={fallbackMail(unsent)}
              className={buttonVariants({ variant: "outline", className: "h-11 rounded-full border-navy/25 px-5" })}
            >
              <Mail /> Send by email
            </a>
          </div>
        </div>
      )}

      <Button type="submit" size="xl" disabled={isSubmitting} className="justify-self-start">
        {isSubmitting && <LoaderCircle className="animate-spin" />}
        {isSubmitting ? "Submitting…" : "Submit registration"}
      </Button>
    </form>
  );
}
