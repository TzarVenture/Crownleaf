"use client";

import Link from "next/link";
import { useEnquiry } from "@/context/EnquiryContext";

/**
 * EnquiryLink
 *
 * A link that opens the site-wide enquiry popup. It is a normal link to the enquiry form on the
 * home page, so it still works with JavaScript off, with right-click and with a modified click
 * (new tab); a plain click opens the popup instead. Give it the same class names as the button
 * or link it replaces.
 *
 * `onBeforeOpen` runs first, so a menu or popup that contains the link can close itself.
 */
export default function EnquiryLink({ onBeforeOpen, onClick, children, ...props }) {
  const { openEnquiry } = useEnquiry();

  return (
    <Link
      href="/#enquiry"
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        // Let the browser handle new-tab and download style clicks
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        onBeforeOpen?.();
        openEnquiry();
      }}
    >
      {children}
    </Link>
  );
}
