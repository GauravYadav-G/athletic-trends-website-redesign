import nodemailer, { type Transporter } from "nodemailer";

const DEFAULT_RECIPIENT = "info@athletictrends.in";

export type EnquiryKind = "contact" | "quote";

export type ContactEnquiryFields = {
  first: string;
  last: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
};

export type QuoteEnquiryFields = {
  name: string;
  phone: string;
  email: string;
  org: string;
  city: string;
  sector: string;
  note: string;
  items: string;
};

export type EnquiryPayload =
  | { kind: "contact"; fields: ContactEnquiryFields }
  | { kind: "quote"; fields: QuoteEnquiryFields };

export type SmtpConfig = {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
  to: string[];
};

const DEFAULT_SMTP_PORT = 465;

function parseBoolean(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined || value.trim() === "") return fallback;
  const normalized = value.trim().toLowerCase();
  if (["true", "1", "yes"].includes(normalized)) return true;
  if (["false", "0", "no"].includes(normalized)) return false;
  return fallback;
}

function parsePort(value: string | undefined): number {
  const parsed = Number.parseInt(value?.trim() || "", 10);
  if (Number.isInteger(parsed) && parsed > 0 && parsed <= 65535) return parsed;
  return DEFAULT_SMTP_PORT;
}

function parseRecipients(value: string | undefined): string[] {
  const raw = value?.trim() || DEFAULT_RECIPIENT;
  return raw
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
}

export function getSmtpConfig(): SmtpConfig {
  const host = process.env.SMTP_HOST?.trim() || "";
  const user = process.env.SMTP_USER?.trim() || "";
  const pass = process.env.SMTP_PASS?.trim() || "";

  const missing: string[] = [];
  if (!host) missing.push("SMTP_HOST");
  if (!user) missing.push("SMTP_USER");
  if (!pass) missing.push("SMTP_PASS");

  if (missing.length > 0) {
    throw new Error(`Missing SMTP environment variables: ${missing.join(", ")}`);
  }

  const port = parsePort(process.env.SMTP_PORT);
  const secure = parseBoolean(process.env.SMTP_SECURE, port === 465);
  const from = process.env.SMTP_FROM?.trim() || `Athletic Trends <${user}>`;
  const to = parseRecipients(process.env.SMTP_TO);

  if (to.length === 0) {
    throw new Error("Missing SMTP recipient email address (SMTP_TO).");
  }

  return { host, port, secure, user, pass, from, to };
}

export function createSmtpTransporter(config: SmtpConfig = getSmtpConfig()): Transporter {
  return nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function buildRows(payload: EnquiryPayload): Array<{ label: string; value: string; multiline?: boolean }> {
  if (payload.kind === "contact") {
    const { first, last, email, phone, topic, message } = payload.fields;
    return [
      { label: "Name", value: `${first} ${last}`.trim() },
      { label: "Email", value: email },
      ...(phone ? [{ label: "Phone", value: phone }] : []),
      ...(topic ? [{ label: "Topic", value: topic }] : []),
      { label: "Message", value: message, multiline: true },
    ];
  }

  const { name, phone, email, org, city, sector, note, items } = payload.fields;
  return [
    { label: "Name", value: name },
    { label: "Phone", value: phone },
    ...(email ? [{ label: "Email", value: email }] : []),
    ...(org ? [{ label: "Organisation", value: org }] : []),
    ...(city ? [{ label: "City", value: city }] : []),
    ...(sector ? [{ label: "Project type", value: sector }] : []),
    ...(items ? [{ label: "Requested items", value: items, multiline: true }] : []),
    ...(note ? [{ label: "Requirement / notes", value: note, multiline: true }] : []),
  ];
}

function formatEnquiryMessage(payload: EnquiryPayload) {
  const isContact = payload.kind === "contact";
  const visitorName = isContact
    ? sanitizeHeaderValue(`${payload.fields.first} ${payload.fields.last}`.trim())
    : sanitizeHeaderValue(payload.fields.name);
  const replyEmail = sanitizeHeaderValue(payload.fields.email);
  const rows = buildRows(payload);

  const subject = isContact
    ? `New website contact message${visitorName ? ` — ${visitorName}` : ""}`
    : `New website quote enquiry${visitorName ? ` — ${visitorName}` : ""}`;

  const heading = isContact ? "New contact message" : "New quote enquiry";
  const timestamp = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date());

  const text = [
    `${heading} (Athletic Trends website)`,
    `Received: ${timestamp} IST`,
    "",
    ...rows.map((row) => (row.multiline ? `${row.label}:\n${row.value}` : `${row.label}: ${row.value}`)),
  ].join("\n");

  const tableRowsHtml = rows
    .map(
      (row) => `
      <tr>
        <th align="left" valign="top" style="padding:10px 14px;border-bottom:1px solid #e6e2da;color:#5c5850;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;width:165px;background:#faf8f4;">
          ${escapeHtml(row.label)}
        </th>
        <td align="left" valign="top" style="padding:10px 14px;border-bottom:1px solid #e6e2da;color:#172121;font-size:14px;line-height:1.55;${row.multiline ? "white-space:pre-line;" : ""}">
          ${escapeHtml(row.value)}
        </td>
      </tr>`
    )
    .join("");

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#f4f1ea;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#172121;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e6e2da;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="padding:20px 24px;background:#0f292e;color:#ffffff;">
          <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#d6b983;">Athletic Trends</p>
          <h1 style="margin:6px 0 0;font-size:20px;line-height:1.25;font-weight:700;color:#ffffff;">${escapeHtml(heading)}</h1>
          <p style="margin:6px 0 0;font-size:12px;color:#c9d6d8;">Received ${escapeHtml(timestamp)} IST</p>
        </td>
      </tr>
      <tr>
        <td style="padding:0;">
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;">
            ${tableRowsHtml}
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:14px 24px;background:#faf8f4;font-size:12px;color:#6f6a61;">
          ${replyEmail ? `Reply directly to this email to respond to ${escapeHtml(replyEmail)}.` : "No email address was provided by the visitor — please follow up by phone."}
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return {
    subject,
    text,
    html,
    replyTo: replyEmail ? (visitorName ? { name: visitorName, address: replyEmail } : replyEmail) : undefined,
  };
}

export async function sendEnquiryEmail(payload: EnquiryPayload) {
  const config = getSmtpConfig();
  const transporter = createSmtpTransporter(config);
  const message = formatEnquiryMessage(payload);

  return transporter.sendMail({
    from: config.from,
    to: config.to,
    replyTo: message.replyTo,
    subject: message.subject,
    text: message.text,
    html: message.html,
  });
}
