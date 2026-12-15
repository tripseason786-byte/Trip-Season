import nodemailer from "nodemailer";

/**
 * Receives website enquiries and emails them to the Trip Season inbox through
 * Gmail SMTP. Configure in .env.local (and in your hosting provider):
 *
 *   GMAIL_USER=enquiry.tripseason@gmail.com
 *   GMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx   (a Google "App password", not the normal password)
 *   ENQUIRY_TO=enquiry.tripseason@gmail.com  (optional; defaults to GMAIL_USER)
 */

type Enquiry = {
  name: string;
  phone: string;
  travellers?: string;
  email?: string;
  date?: string;
  packageName?: string;
  message?: string;
  source?: string;
  /** Honeypot: real visitors never fill this hidden field. */
  website?: string;
};

const LIMITS: Record<keyof Omit<Enquiry, "website">, number> = {
  name: 80,
  phone: 20,
  travellers: 20,
  email: 120,
  date: 20,
  packageName: 120,
  message: 1500,
  source: 60,
};

// Simple in-memory rate limit: at most 5 enquiries per IP every 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function clean(input: unknown): Enquiry | null {
  if (!input || typeof input !== "object") return null;
  const raw = input as Record<string, unknown>;
  const out: Record<string, string> = {};
  for (const [key, max] of Object.entries(LIMITS)) {
    const v = raw[key];
    if (typeof v === "string" && v.trim()) out[key] = v.trim().slice(0, max);
  }
  if (typeof raw.website === "string") out.website = raw.website;
  if (!out.name || out.name.length < 2) return null;
  const digits = (out.phone ?? "").replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) return null;
  if (out.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(out.email)) delete out.email;
  return out as Enquiry;
}

export async function POST(request: Request) {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) {
    console.error("Enquiry email not configured: set GMAIL_USER and GMAIL_APP_PASSWORD.");
    return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return Response.json({ ok: false, error: "too_many" }, { status: 429 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  const enquiry = clean(body);
  if (!enquiry) return Response.json({ ok: false, error: "invalid" }, { status: 422 });
  // Bots fill the hidden field: pretend success so they do not retry.
  if (enquiry.website) return Response.json({ ok: true });

  const rows: [string, string | undefined][] = [
    ["Name", enquiry.name],
    ["Phone", enquiry.phone],
    ["Travellers", enquiry.travellers],
    ["Email", enquiry.email],
    ["Travel date", enquiry.date],
    ["Package", enquiry.packageName],
    ["Message", enquiry.message],
    ["Form", enquiry.source],
  ];
  const filled = rows.filter((r): r is [string, string] => Boolean(r[1]));
  const waNumber = enquiry.phone.replace(/\D/g, "");

  const text = filled.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;color:#1f2328">
      <div style="background:#0b1f3a;color:#fff;padding:20px 24px;border-radius:12px 12px 0 0">
        <p style="margin:0;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#a9cbe6">New website enquiry</p>
        <h1 style="margin:6px 0 0;font-size:22px">${escapeHtml(enquiry.packageName ?? "Kashmir trip enquiry")}</h1>
      </div>
      <table style="width:100%;border-collapse:collapse;border:1px solid #e5e7eb;border-top:0">
        ${filled
          .map(
            ([k, v]) => `<tr>
              <td style="padding:12px 16px;border-bottom:1px solid #eef0f3;width:120px;color:#4a5260;font-size:13px;vertical-align:top">${k}</td>
              <td style="padding:12px 16px;border-bottom:1px solid #eef0f3;font-size:15px;white-space:pre-wrap">${escapeHtml(v)}</td>
            </tr>`,
          )
          .join("")}
      </table>
      <div style="padding:16px 0">
        <a href="tel:${escapeHtml(enquiry.phone)}" style="display:inline-block;background:#0b1f3a;color:#fff;text-decoration:none;padding:10px 18px;border-radius:999px;font-weight:bold;margin-right:8px">Call ${escapeHtml(enquiry.name.split(" ")[0])}</a>
        <a href="https://wa.me/${waNumber.length === 10 ? `91${waNumber}` : waNumber}" style="display:inline-block;background:#1fa855;color:#fff;text-decoration:none;padding:10px 18px;border-radius:999px;font-weight:bold">WhatsApp</a>
      </div>
    </div>`;

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user, pass: pass.replace(/\s/g, "") },
      // Fail fast so the visitor is not left waiting if Gmail is slow or rejects the login.
      connectionTimeout: 5000,
      greetingTimeout: 5000,
      socketTimeout: 7000,
    });
    await transporter.sendMail({
      from: `"Trip Season Website" <${user}>`,
      to: process.env.ENQUIRY_TO || user,
      replyTo: enquiry.email || undefined,
      subject: `New enquiry: ${enquiry.name}${enquiry.packageName ? ` · ${enquiry.packageName}` : ""}`,
      text,
      html,
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Enquiry email failed:", err);
    return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
  }
}
