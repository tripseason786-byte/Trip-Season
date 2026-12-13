import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight, Phone } from "lucide-react";
import { site } from "@/data/site";
import { JsonLdScript, breadcrumbJsonLd } from "@/lib/schema";
import { Footer } from "./Footer";
import { Logo } from "./ui/Logo";

/** Shell for secondary pages (legal, credits): simple header, breadcrumb, readable column. */
export function SimplePage({ title, path, intro, children }: { title: string; path: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <>
      <JsonLdScript data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: title, path }])} />
      <header className="border-b border-navy-900/8 bg-white">
        <div className="container-page flex h-18 items-center justify-between">
          <Link href="/" aria-label="Trip Season home"><Logo /></Link>
          <a href={`tel:${site.phone.e164}`} className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900">
            <Phone size={16} aria-hidden /> <span className="hidden sm:inline">{site.phone.display}</span>
          </a>
        </div>
      </header>
      <main id="main" className="bg-ivory py-12 md:py-16">
        <div className="container-page max-w-3xl">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 text-sm text-slate-ink">
              <li><Link href="/" className="hover:text-navy-900 hover:underline">Home</Link></li>
              <li aria-hidden><ChevronRight size={14} /></li>
              <li aria-current="page" className="font-medium text-navy-900">{title}</li>
            </ol>
          </nav>
          <h1 className="mt-6 text-3xl font-bold text-navy-900 md:text-4xl">{title}</h1>
          {intro ? <div className="mt-4 text-lg leading-relaxed text-slate-ink">{intro}</div> : null}
          <div className="mt-10 space-y-4 text-[0.98rem] leading-relaxed text-slate-ink [&_a]:font-medium [&_a]:text-navy-900 [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-navy-900 [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
            {children}
          </div>
        </div>
      </main>
      <Footer base="/" />
    </>
  );
}

export function LegalDraftNotice() {
  return (
    <p className="rounded-md border border-dashed border-amber-400 bg-amber-50 p-4 text-sm text-amber-900">
      <strong>Draft template:</strong> this page is a starting point written for a small travel business. Please have it
      reviewed and adjusted by Trip Season (and ideally a legal adviser) before publishing.
    </p>
  );
}
