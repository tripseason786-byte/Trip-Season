export type EnquiryPayload = {
  name: string;
  phone: string;
  travellers?: string;
  email?: string;
  date?: string;
  packageName?: string;
  message?: string;
  source: string;
  /** Hidden honeypot field; must stay empty. */
  website?: string;
};

/**
 * Inbox for the no-password fallback (FormSubmit). The very first submission sends
 * an activation email to this address; click "Activate" once and later enquiries arrive.
 * After activation FormSubmit offers a random alias you can paste here to hide the address.
 */
const FALLBACK_INBOX = "enquiry.tripseason@gmail.com";

/**
 * Web3Forms access key (free at web3forms.com; it is emailed to the inbox that receives
 * the enquiries). It is meant to be public, so it can live in the code. Leave it empty
 * to skip Web3Forms.
 */
/** Each service gets this long before we move on, so the button never spins for long. */
const STEP_TIMEOUT_MS = 8000;

const WEB3FORMS_KEY = "257f18d3-9fc2-4ba3-8b3b-9f8e356b0a2d";

/**
 * Sends an enquiry. Order: Web3Forms (if a key is set), then /api/enquiry (Gmail SMTP),
 * then FormSubmit. The first one that succeeds wins, so the customer never sees an error
 * just because one service is down or not set up.
 */
export async function sendEnquiry(payload: EnquiryPayload): Promise<boolean> {
  if (payload.website) return true; // honeypot: pretend success for bots
  if (WEB3FORMS_KEY && (await sendViaWeb3Forms(payload))) return true;
  try {
    const res = await fetch("/api/enquiry", {
      method: "POST",
      signal: AbortSignal.timeout(STEP_TIMEOUT_MS),
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) return true;
    console.warn("Enquiry: /api/enquiry failed with", res.status);
    // Bad input or rate limit: the fallback would not help.
    if (res.status === 422 || res.status === 429 || res.status === 400) return false;
  } catch {
    console.warn("Enquiry: /api/enquiry timed out or was unreachable");
  }
  return sendViaFormSubmit(payload);
}

function subjectFor(p: EnquiryPayload) {
  return `New enquiry: ${p.name}${p.packageName ? ` · ${p.packageName}` : ""}`;
}

/** "2026-12-16" -> "16 Dec 2026" */
function prettyDate(iso?: string) {
  if (!iso) return "";
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

/**
 * Short email: a few combined rows instead of one row per field, and empty
 * fields left out.
 */
function compactFields(p: EnquiryPayload) {
  const people = p.travellers ? `${p.travellers} ${p.travellers === "1" ? "person" : "people"}` : "";
  const trip = [p.packageName || "Custom trip", people, prettyDate(p.date)].filter(Boolean).join(" · ");
  const fields: Record<string, string> = {
    Customer: `${p.name} · ${p.phone}`,
    Trip: trip,
  };
  if (p.email) fields.Email = p.email;
  if (p.message) fields.Note = p.message;
  return fields;
}

async function sendViaWeb3Forms(p: EnquiryPayload): Promise<boolean> {
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      signal: AbortSignal.timeout(STEP_TIMEOUT_MS),
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: subjectFor(p),
        from_name: "Trip Season Website",
        ...(p.email ? { replyto: p.email } : {}),
        ...compactFields(p),
      }),
    });
    const data = (await res.json().catch(() => null)) as { success?: boolean; message?: string } | null;
    if (res.ok && data?.success === true) return true;
    console.warn("Enquiry: Web3Forms failed:", res.status, data?.message);
    return false;
  } catch {
    console.warn("Enquiry: Web3Forms timed out or was unreachable");
    return false;
  }
}

async function sendViaFormSubmit(p: EnquiryPayload): Promise<boolean> {
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${FALLBACK_INBOX}`, {
      method: "POST",
      signal: AbortSignal.timeout(STEP_TIMEOUT_MS),
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        _subject: subjectFor(p),
        _template: "table",
        _captcha: "false",
        Name: p.name,
        Phone: p.phone,
        Travellers: p.travellers || "",
        Email: p.email || "",
        "Travel date": p.date || "",
        Package: p.packageName || "",
        Message: p.message || "",
        Source: p.source,
        ...(p.email ? { _replyto: p.email } : {}),
      }),
    });
    if (!res.ok) return false;
    const data = (await res.json().catch(() => null)) as { success?: boolean | string } | null;
    return data?.success === true || data?.success === "true";
  } catch {
    return false;
  }
}
