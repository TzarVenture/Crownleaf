"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import EnquiryModal from "@/components/EnquiryModal";

const EnquiryContext = createContext(null);

/**
 * EnquiryProvider
 *
 * Holds whether the site-wide enquiry popup is open and renders it once, for every page. Any
 * enquiry button or link calls openEnquiry() (usually through <EnquiryLink>) instead of jumping
 * to the form on the home page.
 */
export function EnquiryProvider({ children }) {
  const [open, setOpen] = useState(false);

  const openEnquiry = useCallback(() => setOpen(true), []);
  const closeEnquiry = useCallback(() => setOpen(false), []);

  // The page behind the popup does not scroll while it is open
  useEffect(() => {
    if (!open) return undefined;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [open]);

  const value = useMemo(() => ({ open, openEnquiry, closeEnquiry }), [open, openEnquiry, closeEnquiry]);

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      {open && <EnquiryModal onClose={closeEnquiry} />}
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const context = useContext(EnquiryContext);
  if (!context) throw new Error("useEnquiry must be used inside <EnquiryProvider>");
  return context;
}
