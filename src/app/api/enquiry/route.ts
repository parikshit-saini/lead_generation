import { NextResponse } from "next/server";
import { validateEnquiry, type Enquiry } from "@/lib/enquiry";

/**
 * Enquiry endpoint.
 * - Validates with the same rules as the client.
 * - Drops honeypot submissions silently.
 * - Applies a basic per-IP rate limit (in-memory; use a shared store in multi-instance hosting).
 * - Forwards valid enquiries as JSON to ENQUIRY_WEBHOOK_URL when set
 *   (Zapier, Make, Slack, CRM workflow…). Otherwise logs to the server console.
 */

const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const clean = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Partial<Enquiry>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  // Honeypot — pretend success so bots learn nothing.
  if (clean(body.website)) return NextResponse.json({ ok: true });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) {
    return NextResponse.json({ ok: false, message: "Too many submissions. Please try again later." }, { status: 429 });
  }

  const enquiry: Enquiry = {
    industry: clean(body.industry, 60),
    service: clean(body.service, 60),
    volume: clean(body.volume, 40),
    markets: clean(body.markets, 160),
    name: clean(body.name, 80),
    email: clean(body.email, 160),
    phone: clean(body.phone, 30),
    company: clean(body.company, 120),
    message: clean(body.message, 2000),
    consent: body.consent === true,
    intent: ["quote", "sample", "call", "general"].includes(clean(body.intent)) ? clean(body.intent) : "general",
  };

  const errors = validateEnquiry(enquiry);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, errors, message: "Please check the highlighted fields." }, { status: 422 });
  }

  const payload = { ...enquiry, receivedAt: new Date().toISOString(), source: "website" };
  const webhook = process.env.ENQUIRY_WEBHOOK_URL;

  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    } catch (err) {
      console.error("[enquiry] webhook delivery failed", err);
      return NextResponse.json(
        { ok: false, message: "We couldn't submit your enquiry right now. Please email us directly." },
        { status: 502 },
      );
    }
  } else {
    console.info("[enquiry] received (set ENQUIRY_WEBHOOK_URL to forward):", payload);
  }

  return NextResponse.json({ ok: true });
}
