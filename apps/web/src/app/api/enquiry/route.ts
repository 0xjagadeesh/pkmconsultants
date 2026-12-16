import { checkBotId } from "botid/server";
import { NextResponse } from "next/server";

/**
 * Project enquiry endpoint for the contact form. Emails the enquiry through
 * Resend's HTTP API. Set these in the hosting environment (server-only):
 *
 *   RESEND_API_KEY      API key
 *   ENQUIRY_TO_EMAIL    inbox that receives enquiries
 *   ENQUIRY_FROM_EMAIL  sender on a domain verified in Resend,
 *                       e.g. "PKM Consultants <website@yourdomain.in>"
 *
 * Without them it answers 503, so the form shows an error instead of
 * pretending the enquiry was sent.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const list = (value: unknown) =>
  Array.isArray(value)
    ? value.filter((v): v is string => typeof v === "string").slice(0, 10)
    : [];

export async function POST(request: Request) {
  // Vercel BotID (set up in src/instrumentation-client.ts). Always passes
  // in local development.
  const verification = await checkBotId();
  if (verification.isBot) {
    return NextResponse.json({ ok: false, error: "bot" }, { status: 403 });
  }

  const body = (await request.json().catch(() => null)) as Record<
    string,
    unknown
  > | null;

  const name = text(body?.name, 120);
  const email = text(body?.email, 254);
  const phone = text(body?.phone, 40);
  const company = text(body?.company, 160);
  const profile = text(body?.profile, 80);
  const services = list(body?.services).map((s) => s.slice(0, 60));
  const message = text(body?.message, 5000);
  const source = text(body?.source, 200);
  // Honeypot: bots fill hidden fields.
  if (text(body?.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  if (!(name && EMAIL_RE.test(email)) || message.length < 5) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  if (!(apiKey && to && from)) {
    return NextResponse.json(
      { ok: false, error: "not-configured" },
      { status: 503 }
    );
  }

  const details: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Phone", phone],
    ["Company", company],
    ["Profile", profile],
    ["Services", services.join(", ")],
    ["Came from", source],
  ];
  const lines = [
    ...details.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
    "",
    message,
  ];

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Project enquiry: ${name}${services.length > 0 ? ` (${services.join(", ")})` : ""}`,
      text: lines.join("\n"),
    }),
  }).catch(() => null);

  return res?.ok
    ? NextResponse.json({ ok: true })
    : NextResponse.json({ ok: false, error: "send-failed" }, { status: 502 });
}
