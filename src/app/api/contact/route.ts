import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const MAX_BODY = 6000;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX = 5; // max submissions per IP per window

// In-memory rate limiting. Good enough for a low-traffic portfolio site;
// for higher traffic, use a shared store (e.g. Upstash Redis) instead.
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT_MAX;
}

// Idempotency: if a visitor's first submit actually sent the mail but the
// success reply was lost on the way back to the browser, the form retries
// with the same key — and this returns the stored success WITHOUT sending
// a second mail. Only successful (200) results are cached, for 10 minutes.
const sentKeys = new Map<string, { at: number; body: unknown }>();

function getCachedSuccess(key: string): unknown | null {
  const entry = sentKeys.get(key);
  if (!entry) return null;
  if (Date.now() - entry.at > RATE_LIMIT_WINDOW_MS) {
    sentKeys.delete(key);
    return null;
  }
  return entry.body;
}

function sanitize(value: string): string {
  return value
    .replace(/[<>]/g, "") // strip angle brackets (basic XSS defence for any echoed text)
    .replace(/[\r\n]+/g, " ")
    .trim();
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  let body: unknown;
  try {
    const text = await req.text();
    if (text.length > MAX_BODY) {
      return NextResponse.json({ message: "Message is too large." }, { status: 413 });
    }
    body = JSON.parse(text) as unknown;
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }
  const { name, email, subject, message, website, idempotencyKey } = body as Record<string, unknown>;

  // A retry of an already-delivered message: answer from the cache without
  // re-sending and without counting toward the rate limit.
  const key = typeof idempotencyKey === "string" ? idempotencyKey.slice(0, 64) : "";
  if (key) {
    const cached = getCachedSuccess(key);
    if (cached !== null) {
      return NextResponse.json(cached as Record<string, unknown>, { status: 200 });
    }
  }

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { message: "Too many messages sent. Please wait 10 minutes and try again." },
      { status: 429 },
    );
  }

  // Honeypot: bots fill this hidden field; real users leave it empty.
  if (typeof website === "string" && website.trim() !== "") {
    return NextResponse.json({ message: "Thank you — your message was sent." }, { status: 200 });
  }

  if (
    typeof name !== "string" || typeof email !== "string" ||
    typeof subject !== "string" || typeof message !== "string"
  ) {
    return NextResponse.json({ message: "All fields are required." }, { status: 400 });
  }

  const clean = {
    name: sanitize(name).slice(0, 100),
    email: email.trim().slice(0, 254),
    subject: sanitize(subject).slice(0, 150),
    message: sanitize(message).slice(0, 5000),
  };

  if (clean.name.length < 2) {
    return NextResponse.json({ message: "Please enter your name." }, { status: 400 });
  }
  if (!isValidEmail(clean.email)) {
    return NextResponse.json({ message: "Please enter a valid email address." }, { status: 400 });
  }
  if (clean.subject.length < 3) {
    return NextResponse.json({ message: "Please enter a subject." }, { status: 400 });
  }
  if (clean.message.length < 10) {
    return NextResponse.json({ message: "Please write a message of at least 10 characters." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  // No email provider configured: be honest about it — do NOT pretend the
  // message was delivered. The frontend shows a mailto fallback.
  if (!apiKey || !to || !from) {
    return NextResponse.json(
      {
        message:
          "The contact form is not connected to an email provider yet, so your message was not sent. Please email me directly instead.",
        mailto: `mailto:${process.env.CONTACT_TO_EMAIL ?? "mdjakariaakber@gmail.com"}?subject=${encodeURIComponent(clean.subject)}`,
      },
      { status: 503 },
    );
  }

  // Resend can be slow to answer; without a timeout the request hangs until
  // Vercel kills the function, and the browser only sees "could not reach
  // the server". Fail fast (8s) and retry once on a transient failure.
  let delivered = false;
  for (let attempt = 0; attempt < 2 && !delivered; attempt++) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: clean.email,
          subject: `[Portfolio] ${clean.subject}`,
          text: `Name: ${clean.name}\nEmail: ${clean.email}\n\n${clean.message}`,
        }),
        signal: AbortSignal.timeout(8000),
      });
      delivered = res.ok;
    } catch {
      delivered = false;
    }
  }
  if (!delivered) {
    return NextResponse.json(
      { message: "The message could not be delivered right now. Please email me directly." },
      { status: 502 },
    );
  }

  const successBody = {
    message: "Thank you — your message was sent. I'll get back to you soon.",
  };
  if (key) {
    sentKeys.set(key, { at: Date.now(), body: successBody });
  }
  return NextResponse.json(successBody, { status: 200 });
}
