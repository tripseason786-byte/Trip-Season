# Trip Season: Kashmir Tour Packages landing page

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where things live
- `src/data/site.ts`: business details (phone, WhatsApp, email, address, Google rating, social links, domain)
- `src/data/packages.ts`, `stays.ts`, `destinations.ts`, `faqs.ts`, `testimonials.ts`: page content
- `src/data/credits.ts`: photo credits (Wikimedia Commons, CC licences), shown at `/photo-credits`
- `src/components/`: one component per section
- `src/lib/schema.tsx`: JSON-LD (TravelAgency, WebSite, WebPage, BreadcrumbList)

## Before launch: replace placeholders
1. **Domain**: set `NEXT_PUBLIC_SITE_URL` (see `.env.example`).
2. **Reviews**: paste 3–6 genuine Google reviews into `src/data/testimonials.ts` and remove `placeholder: true`.
3. **Prices / durations**: set `startingPrice` and `duration` in `src/data/packages.ts` (null shows "Price on request").
4. **Logo**: replace the placeholder in `src/components/ui/Logo.tsx`, `public/logo.svg` and `src/app/icon.svg`.
5. **Social links**: add URLs in `site.social` (empty ones are hidden).
6. **WhatsApp number**: assumed to be the same as the phone number; change `site.whatsapp.number` if it differs.
7. **Legal pages**: fill the `[PLACEHOLDER]` sections in Terms and review the Privacy Policy.
8. **Google rating**: update `site.googleRating` periodically to match the live listing.

## Enquiry forms
The forms validate input, then open WhatsApp with the enquiry already filled in, and push a
`generate_lead` event to `window.dataLayer` (for a Google Ads / GA4 conversion via Google Tag Manager).
To also receive enquiries by email or in a CRM, add a server action or API route in `EnquiryForm.tsx`.
