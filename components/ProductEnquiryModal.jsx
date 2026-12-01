"use client";

import { useCallback, useRef, useState } from "react";
import { useFocusTrap } from "@/lib/useFocusTrap";

const EMPTY = { name: "", email: "", phone: "", company: "", quantity: "", consent: false, website: "" };

const labelClass = "block text-[11px] font-semibold uppercase tracking-[0.1em] text-crown-forest mb-1.5";
const inputClass =
  "w-full px-3.5 py-3 border border-crown-border/70 focus:border-crown-gold focus:ring-2 focus:ring-crown-gold/25 text-sm text-crown-forest bg-white placeholder:text-stone-400 outline-none transition-all";

/**
 * ProductEnquiryModal
 *
 * The "Request Bulk Pricing" popup on Mokobara product pages. It sends the same enquiry the home page form
 * sends (through /api/enquiry), plus the product and chosen option so the team knows what was asked
 * about. The budget WordPress requires is filled with the listed price, so the buyer is not asked.
 *
 * Props: productName, option (e.g. the colour, may be empty), price (listed price text), onClose.
 */
export default function ProductEnquiryModal({ productName, option, price, onClose }) {
  const dialogRef = useRef(null);
  const [form, setForm] = useState(EMPTY);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const close = useCallback(() => onClose(), [onClose]);
  useFocusTrap(dialogRef, true, close);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          budget: price || "As listed",
          product: productName,
          option: option || "",
        }),
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setIsSubmitted(true);
      } else {
        setErrorMessage(data.message || "Unable to send enquiry. Please check your inputs and try again.");
      }
    } catch (err) {
      console.error("Submission error:", err);
      setErrorMessage("Network connection error. Please try again or email us directly at info@crownleaf.co.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center px-3 sm:px-4 py-6 bg-black/50 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-enquiry-title"
        className="relative w-full max-w-xl bg-white border border-crown-line p-5 sm:p-8"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close enquiry form"
          className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center text-crown-green hover:bg-crown-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {isSubmitted ? (
          <div role="status" className="py-8 text-center space-y-4">
            <h2 id="product-enquiry-title" className="text-xl font-bold text-crown-forest">
              Thank you for your enquiry
            </h2>
            <p className="text-sm text-crown-ink/75">We will get back to you shortly with a volume quotation.</p>
            <button
              type="button"
              onClick={close}
              className="inline-flex items-center justify-center px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] bg-crown-green text-white hover:bg-crown-green-dark transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold focus-visible:ring-offset-2"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <span className="block text-[11px] font-bold uppercase tracking-[0.24em] text-crown-gold-hover mb-2">Request Bulk Pricing</span>
            <h2 id="product-enquiry-title" className="pr-10 text-xl sm:text-2xl font-bold tracking-tight text-crown-green leading-tight">
              {productName}
            </h2>
            {option && <p className="mt-1 text-sm text-crown-ink/70">Colour: {option}</p>}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="pe-name" className={labelClass}>
                    Name <span className="text-crown-gold-hover">*</span>
                  </label>
                  <input id="pe-name" name="name" type="text" required autoComplete="name" placeholder="Your name" value={form.name} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="pe-email" className={labelClass}>
                    Email <span className="text-crown-gold-hover">*</span>
                  </label>
                  <input id="pe-email" name="email" type="email" required autoComplete="email" placeholder="Work email" value={form.email} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="pe-phone" className={labelClass}>
                    Phone
                  </label>
                  <input id="pe-phone" name="phone" type="tel" autoComplete="tel" placeholder="Phone number" value={form.phone} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="pe-company" className={labelClass}>
                    Company
                  </label>
                  <input id="pe-company" name="company" type="text" autoComplete="organization" placeholder="Company name" value={form.company} onChange={handleChange} className={inputClass} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="pe-quantity" className={labelClass}>
                    Number of pieces <span className="text-crown-gold-hover">*</span>
                  </label>
                  <input id="pe-quantity" name="quantity" type="text" inputMode="numeric" required placeholder="e.g. 50" value={form.quantity} onChange={handleChange} className={inputClass} />
                </div>
              </div>

              <label htmlFor="pe-consent" className="flex items-start gap-3 cursor-pointer">
                <input
                  id="pe-consent"
                  name="consent"
                  type="checkbox"
                  required
                  checked={form.consent}
                  onChange={handleChange}
                  className="mt-0.5 w-4 h-4 accent-crown-gold cursor-pointer shrink-0"
                />
                <span className="text-xs leading-relaxed text-crown-ink/75">
                  By proceeding, I agree to the T&amp;C and Privacy Policy. Yes, I would like to receive updates via WhatsApp.{" "}
                  <span className="text-crown-gold-hover">*</span>
                </span>
              </label>

              {/* Honeypot: real visitors never see or fill this field. Kept last so focus starts on the name field. */}
              <div className="hidden" aria-hidden="true">
                <input name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={handleChange} />
              </div>

              {errorMessage && (
                <div role="alert" className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs leading-snug">
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center px-8 h-12 text-xs font-bold uppercase tracking-[0.16em] bg-crown-green hover:bg-crown-green-dark text-white transition-colors cursor-pointer disabled:opacity-75 focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold focus-visible:ring-offset-2"
              >
                {isSubmitting ? "Sending..." : "Send enquiry"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
