import type { NextApiRequest, NextApiResponse } from "next";
import { sendEnquiryEmail, type EnquiryPayload } from "../../lib/server/mailer";

export const config = {
  api: {
    bodyParser: {
      sizeLimit: "64kb",
    },
  },
};

type ApiResponse = { ok: true } | { ok: false; error: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 8;
const RATE_LIMIT_MAX_ENTRIES = 5000;

const rateBuckets = new Map<string, number[]>();

function getClientIp(req: NextApiRequest): string {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.trim()) {
    return forwarded.split(",")[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded[0]) {
    return forwarded[0].split(",")[0].trim();
  }
  return req.socket.remoteAddress || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const cutoff = now - RATE_LIMIT_WINDOW_MS;

  if (rateBuckets.size > RATE_LIMIT_MAX_ENTRIES) {
    for (const [key, timestamps] of rateBuckets) {
      const fresh = timestamps.filter((t) => t > cutoff);
      if (fresh.length === 0) rateBuckets.delete(key);
      else rateBuckets.set(key, fresh);
    }
  }

  const recent = (rateBuckets.get(ip) ?? []).filter((t) => t > cutoff);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateBuckets.set(ip, recent);
    return true;
  }

  recent.push(now);
  rateBuckets.set(ip, recent);
  return false;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function cleanText(value: unknown, maxLength: number, multiline = false): string {
  if (typeof value !== "string") return "";
  const normalized = multiline
    ? value.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    : value.replace(/[\r\n\u0000-\u001F\u007F]+/g, " ");
  return normalized.trim().slice(0, maxLength);
}

function parseEnquiryBody(body: unknown): { payload?: EnquiryPayload; honeypot?: boolean; error?: string } {
  if (!isRecord(body)) {
    return { error: "Invalid request payload." };
  }

  const kind = body.kind;
  const rawFields = isRecord(body.fields) ? body.fields : body;

  // Silently ignore bot submissions that fill a honeypot field.
  if (cleanText(rawFields.website ?? body.website, 200)) {
    return { honeypot: true };
  }

  if (kind === "contact") {
    const first = cleanText(rawFields.first, 120);
    const last = cleanText(rawFields.last, 120);
    const email = cleanText(rawFields.email, 254);
    const phone = cleanText(rawFields.phone, 40);
    const topic = cleanText(rawFields.topic, 160);
    const message = cleanText(rawFields.message, 4000, true);

    if (!first || !last || !email || !message) {
      return { error: "Please fill in your name, email and message." };
    }
    if (!EMAIL_RE.test(email)) {
      return { error: "Please enter a valid email address." };
    }

    return {
      payload: {
        kind: "contact",
        fields: { first, last, email, phone, topic, message },
      },
    };
  }

  if (kind === "quote") {
    const name = cleanText(rawFields.name, 160);
    const phone = cleanText(rawFields.phone, 40);
    const email = cleanText(rawFields.email, 254);
    const org = cleanText(rawFields.org, 160);
    const city = cleanText(rawFields.city, 120);
    const sector = cleanText(rawFields.sector, 160);
    const note = cleanText(rawFields.note, 4000, true);
    const items = cleanText(rawFields.items, 4000, true);

    if (!name || !phone) {
      return { error: "Please fill in your name and phone number." };
    }
    if (email && !EMAIL_RE.test(email)) {
      return { error: "Please enter a valid email address." };
    }

    return {
      payload: {
        kind: "quote",
        fields: { name, phone, email, org, city, sector, note, items },
      },
    };
  }

  return { error: "Unknown enquiry type." };
}

export default async function handler(req: NextApiRequest, res: NextApiResponse<ApiResponse>) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed." });
  }

  if (isRateLimited(getClientIp(req))) {
    res.setHeader("Retry-After", String(Math.ceil(RATE_LIMIT_WINDOW_MS / 1000)));
    return res.status(429).json({
      ok: false,
      error: "Too many enquiries sent recently. Please wait a few minutes or contact us by phone or WhatsApp.",
    });
  }

  const parsed = parseEnquiryBody(req.body);
  if (parsed.honeypot) {
    return res.status(200).json({ ok: true });
  }
  if (!parsed.payload) {
    return res.status(400).json({ ok: false, error: parsed.error || "Invalid enquiry details." });
  }

  try {
    await sendEnquiryEmail(parsed.payload);
    return res.status(200).json({ ok: true });
  } catch (err) {
    const mailErr = err as { code?: string; responseCode?: number; command?: string; message?: string };
    console.error("Failed to send enquiry email:", {
      code: mailErr.code,
      responseCode: mailErr.responseCode,
      command: mailErr.command,
      message: mailErr.message,
    });
    return res.status(500).json({
      ok: false,
      error: "We couldn’t send your enquiry. Please try again or contact us by phone or WhatsApp.",
    });
  }
}
