import type { Metadata } from "next";
import { LegalDraftNotice, SimplePage } from "@/components/SimplePage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Trip Season collects, uses and protects the personal information you share when enquiring about Kashmir tour packages.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <SimplePage title="Privacy Policy" path="/privacy-policy" intro="How we handle the information you share with us.">
      <LegalDraftNotice />
      <h2>Information we collect</h2>
      <p>
        When you send an enquiry through our website, WhatsApp, phone or email, we collect the details you choose to share, such
        as your name, phone number, email address, travel dates, number of travellers and trip preferences.
      </p>
      <h2>How we use your information</h2>
      <ul>
        <li>To respond to your enquiry and prepare a customised itinerary and quote.</li>
        <li>To make hotel, houseboat, transport and other bookings you confirm with us.</li>
        <li>To contact you about your trip before, during and after travel.</li>
      </ul>
      <p>We do not sell your personal information. We share it only with service providers (such as hotels, houseboats and transport operators) as needed to deliver the trip you book.</p>
      <h2>WhatsApp enquiries</h2>
      <p>
        Our website forms prepare a message in WhatsApp, which you send to us yourself. Messages sent through WhatsApp are also
        subject to WhatsApp&apos;s own privacy policy.
      </p>
      <h2>Analytics and advertising</h2>
      <p>
        We may use tools such as Google Analytics and Google Ads to understand how visitors use our website and to measure the
        effectiveness of our advertising. These tools may use cookies. You can control cookies through your browser settings.
      </p>
      <h2>Your choices</h2>
      <p>You can ask us to update or delete the personal information we hold about you at any time by contacting us.</p>
      <h2>Contact</h2>
      <p>
        {site.legalName}, {site.address.full}
        <br />
        Phone: <a href={`tel:${site.phone.e164}`}>{site.phone.display}</a> · Email: <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
    </SimplePage>
  );
}
