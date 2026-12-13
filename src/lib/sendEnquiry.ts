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

/** Sends an enquiry to /api/enquiry, which emails it to the Trip Season inbox. */
export async function sendEnquiry(payload: EnquiryPayload): Promise<boolean> {
  try {
    const res = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch {
    return false;
  }
}
