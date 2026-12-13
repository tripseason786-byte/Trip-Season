import type { Metadata } from "next";
import { LegalDraftNotice, SimplePage } from "@/components/SimplePage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Booking terms for Kashmir tour packages, hotels and houseboat stays arranged by Trip Season.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <SimplePage title="Terms & Conditions" path="/terms-and-conditions" intro="The terms that apply when you book a trip with Trip Season.">
      <LegalDraftNotice />
      <h2>Quotes and bookings</h2>
      <p>
        Quotes are based on the travel dates, group size and services requested, and are subject to availability at the time of
        booking. A booking is confirmed once we receive the advance payment stated in your quote.
      </p>
      <h2>Payments</h2>
      <p>[PLACEHOLDER: advance percentage, balance due date and accepted payment methods.]</p>
      <h2>Cancellations and refunds</h2>
      <p>[PLACEHOLDER: cancellation charges by number of days before travel, and refund timelines.]</p>
      <h2>Inclusions and exclusions</h2>
      <p>
        Each itinerary lists what is included. Unless stated, personal expenses, entry tickets, gondola tickets, pony rides, local
        union taxis and travel insurance are not included.
      </p>
      <h2>Changes and circumstances beyond our control</h2>
      <p>
        Weather, road closures, government advisories and other events beyond our control may require changes to an itinerary.
        We will always try to offer the best available alternative.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about these terms? Call <a href={`tel:${site.phone.e164}`}>{site.phone.display}</a> or email{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </SimplePage>
  );
}
