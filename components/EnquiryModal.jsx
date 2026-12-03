"use client";

import { useCallback, useRef } from "react";
import { usePathname } from "next/navigation";
import EnquiryCard from "@/components/EnquiryCard";
import { useFocusTrap } from "@/lib/useFocusTrap";

/**
 * EnquiryModal
 *
 * The one general enquiry popup for the whole site: the dialog frame (backdrop, focus trap,
 * Escape, cross) around the shared EnquiryCard form. It is the same form as the home page
 * section, never prefilled. The page the visitor was on is sent quietly as `source`.
 * Rendered by EnquiryProvider; open it with useEnquiry().openEnquiry() or <EnquiryLink>.
 */
export default function EnquiryModal({ onClose }) {
  const dialogRef = useRef(null);
  const pathname = usePathname();

  const close = useCallback(() => onClose(), [onClose]);
  useFocusTrap(dialogRef, true, close);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start sm:items-center justify-center px-3 sm:px-4 py-6 bg-black/50 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-modal-title"
        className="relative w-full max-w-lg bg-crown-green-dark border border-crown-gold/70 rounded-panel p-5 sm:p-6"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close enquiry form"
          className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center rounded-control text-white/80 hover:text-white hover:bg-white/10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className="mb-5 pr-10">
          <span className="block text-[11px] font-bold uppercase tracking-[0.24em] text-crown-gold mb-2">Bulk and Corporate Enquiry</span>
          <h2 id="enquiry-modal-title" className="text-2xl font-bold tracking-tight text-white">
            Request a <span className="text-crown-gold">Quotation</span>
          </h2>
          <p className="mt-1.5 text-sm text-white/70">Tell us what you need. We will send a volume quotation.</p>
        </div>

        <EnquiryCard bare source={pathname} onClose={close} />
      </div>
    </div>
  );
}
