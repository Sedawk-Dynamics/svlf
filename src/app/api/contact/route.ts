import { contactSchema } from "@/lib/contact-schema";
import { site } from "@/lib/site";

/**
 * Sends enquiries by email through Resend.
 * Needs RESEND_API_KEY and CONTACT_FROM (see .env.example). Without them it
 * returns 503 and the form offers email and WhatsApp instead, so an enquiry is
 * never reported as sent when it was not.
 */
export async function POST(request: Request) {
  const parsed = contactSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "invalid" }, { status: 400 });

  const { name, phone, email, message, website } = parsed.data;
  if (website) return Response.json({ ok: true });

  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  if (!key || !from) return Response.json({ error: "not_configured" }, { status: 503 });

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [process.env.CONTACT_TO ?? site.email],
        reply_to: email,
        subject: `Website enquiry from ${name.replace(/[\r\n]+/g, " ")}`,
        text: `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}`);
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact form delivery failed:", error);
    return Response.json({ error: "delivery_failed" }, { status: 502 });
  }
}
