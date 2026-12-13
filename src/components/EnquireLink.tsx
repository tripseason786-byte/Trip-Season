"use client";

import type { ReactNode } from "react";
import { OPEN_ENQUIRY_EVENT, type OpenEnquiryDetail } from "./EnquiryModal";

/**
 * Opens the quick-enquiry popup, optionally pre-filled with a package name
 * and a note. Without JavaScript it falls back to the contact section link.
 */
export function EnquireLink({
  children,
  className,
  packageName,
  note,
  ariaLabel,
  onClick,
}: OpenEnquiryDetail & { children: ReactNode; className?: string; ariaLabel?: string; onClick?: () => void }) {
  return (
    <a
      href="#contact"
      aria-label={ariaLabel}
      aria-haspopup="dialog"
      className={className}
      onClick={(e) => {
        e.preventDefault();
        onClick?.();
        window.dispatchEvent(new CustomEvent<OpenEnquiryDetail>(OPEN_ENQUIRY_EVENT, { detail: { packageName, note } }));
      }}
    >
      {children}
    </a>
  );
}
