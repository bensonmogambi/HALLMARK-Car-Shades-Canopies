import { services } from "@/lib/content";

/**
 * Receives quote-form and calculator leads and emails them via Resend (https://resend.com).
 * Env: RESEND_API_KEY, LEAD_TO_EMAIL, LEAD_FROM_EMAIL (see .env.example).
 * Without them, the lead is logged to the server console and the visitor still sees success
 * (they are also offered "Send via WhatsApp").
 */

const MAX_PHOTO = 4 * 1024 * 1024; // keep under Vercel's 4.5 MB request limit
const str = (v: FormDataEntryValue | null, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return Response.json({ ok: false, error: "Invalid form data." }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (str(form.get("company_website"))) return Response.json({ ok: true });

  const name = str(form.get("name"), 120);
  const phone = str(form.get("phone"), 40);
  if (!name || !phone) return Response.json({ ok: false, error: "Name and phone are required." }, { status: 400 });

  const serviceSlug = str(form.get("service"), 80);
  const lead = {
    name,
    phone,
    location: str(form.get("location"), 120) || "-",
    service: services.find((s) => s.slug === serviceSlug)?.name || "Not sure yet",
    cars: str(form.get("cars"), 10) || "-",
    notes: str(form.get("notes"), 2000) || "-",
    source: str(form.get("source"), 40) || "quote form",
    page: req.headers.get("referer") || "-",
  };

  const attachments: { filename: string; content: string }[] = [];
  const photo = form.get("photo");
  if (photo instanceof File && photo.size > 0) {
    if (photo.size > MAX_PHOTO || !photo.type.startsWith("image/")) {
      return Response.json({ ok: false, error: "Photo must be an image under 4 MB." }, { status: 400 });
    }
    const buf = Buffer.from(await photo.arrayBuffer());
    attachments.push({ filename: photo.name || "site-photo.jpg", content: buf.toString("base64") });
  }

  const text = [
    "New quote request from the website",
    "",
    `Name:      ${lead.name}`,
    `Phone:     ${lead.phone}`,
    `Location:  ${lead.location}`,
    `Service:   ${lead.service}`,
    `Cars:      ${lead.cars}`,
    `Source:    ${lead.source}`,
    `Page:      ${lead.page}`,
    "",
    "Notes:",
    lead.notes,
    "",
    `WhatsApp the client: https://wa.me/${lead.phone.replace(/[^\d]/g, "").replace(/^0/, "254")}`,
  ].join("\n");

  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_TO_EMAIL;
  if (!key || !to) {
    console.log("[lead] Email not configured, lead received:\n" + text + (attachments.length ? "\n(photo attached)" : ""));
    return Response.json({ ok: true, emailed: false });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.LEAD_FROM_EMAIL || "Website Leads <onboarding@resend.dev>",
      to: to.split(",").map((s) => s.trim()),
      subject: `New lead: ${lead.service} – ${lead.location} (${lead.name})`,
      text,
      attachments,
    }),
  });

  if (!res.ok) {
    console.error("[lead] Resend error", res.status, await res.text());
    return Response.json({ ok: false, error: "We couldn't send your request." }, { status: 502 });
  }
  return Response.json({ ok: true, emailed: true });
}
