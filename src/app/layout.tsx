import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import Script from "next/script";
import { MotionProvider } from "@/components/ui/Motion";
import { site } from "@/data/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap", weight: ["500", "600", "700", "800"] });

/** Google Tag Manager container. Loaded after the page is interactive so it never slows the first paint. */
const GTM_ID = "GTM-5TXCR2KC";

const title = "Kashmir Tour Packages – Plan Your Perfect Kashmir Holiday | Trip Season";
const description =
  "Customised Kashmir tour packages and holiday packages from a local Kashmir travel company. Honeymoon, family, luxury & budget trips with hotels and Dal Lake houseboats. Get a free quote.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Trip Season" },
  description,
  applicationName: site.name,
  keywords: [
    "Kashmir tour packages",
    "Kashmir holiday packages",
    "Kashmir trip packages",
    "Kashmir honeymoon packages",
    "Kashmir family tour packages",
    "Kashmir tour package with hotel",
    "houseboats in Srinagar",
    "Srinagar tour packages",
    "Gulmarg tour packages",
    "Pahalgam tour packages",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title,
    description,
    images: [
      {
        url: "/images/hero-dal-lake.jpg",
        width: 1920,
        height: 1280,
        alt: "Shikaras on Dal Lake beneath snow-covered mountains in Srinagar, Kashmir",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/hero-dal-lake.jpg"],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false },
  category: "travel",
};

export const viewport: Viewport = {
  themeColor: "#0b1f3a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${manrope.variable} antialiased`}>
      <body className="min-h-dvh">
        <MotionProvider>{children}</MotionProvider>
        <Script id="google-tag" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        <Script src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} strategy="afterInteractive" />
      </body>
    </html>
  );
}
