import type { Metadata } from "next";
import Image from "next/image";
import { SimplePage } from "@/components/SimplePage";
import { photoCredits } from "@/data/credits";

export const metadata: Metadata = {
  title: "Photo Credits",
  description: "Credits and licences for the photographs of Kashmir used on the Trip Season website.",
  alternates: { canonical: "/photo-credits" },
};

export default function PhotoCreditsPage() {
  return (
    <SimplePage
      title="Photo Credits"
      path="/photo-credits"
      intro="The photographs on this website come from Wikimedia Commons and are used under the Creative Commons licences listed below. Images have been resized for the web."
    >
      <ul className="!list-none !space-y-0 divide-y divide-navy-900/10 !pl-0">
        {photoCredits.map((c) => (
          <li key={c.file} className="flex items-center gap-4 !pl-0 py-4">
            <span className="relative size-16 shrink-0 overflow-hidden rounded bg-sand">
              <Image src={c.file} alt="" fill sizes="64px" quality={70} className="object-cover" />
            </span>
            <span className="min-w-0 text-sm">
              <a href={c.source} target="_blank" rel="noopener noreferrer" className="block truncate">{c.title}</a>
              <span className="block text-slate-ink">
                by {c.author} ·{" "}
                {c.licenseUrl ? (
                  <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer">{c.license}</a>
                ) : (
                  c.license
                )}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </SimplePage>
  );
}
