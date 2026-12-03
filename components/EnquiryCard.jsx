"use client";

import { useId, useState } from "react";
import Link from "next/link";

const EMPTY = {
  name: "",
  email: "",
  phone: "",
  company: "",
  budget: "",
  quantity: "",
  consent: false,
  website: "", // honeypot, must stay empty
};

// Small line icons for the fields (inline SVG, no icon library)
const ICONS = {
  user: "M12 12a4 4 0 100-8 4 4 0 000 8zM4.5 20a7.5 7.5 0 0115 0",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A15 15 0 014 5a1 1 0 011-1z",
  building: "M5 20V5h9v15M14 10h5v10M8 8.5h3M8 12h3M8 15.5h3M3 20h18",
  tag: "M3 12V4h8l10 10-8 8L3 12zM7.5 8.5h.01",
  hash: "M9 4L7 20M17 4l-2 16M4 9h16M3 15h16",
};

function Icon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-crown-gold-soft/70 transition-colors duration-150 peer-focus:text-crown-gold"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={ICONS[name]} />
    </svg>
  );
}

const inputClass =
  "enquiry-input peer w-full h-[52px] pl-11 pr-3 rounded-control bg-white/5 border border-white/15 text-sm text-white placeholder:text-white/60 outline-none transition-colors duration-150 focus:border-crown-gold focus:bg-white/10";

// One field: a visually hidden label (placeholders carry the visible text) and the icon at the left
function Field({ id, icon, label, className = "", ...input }) {
  return (
    <div className={`relative ${className}`}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input id={id} placeholder={label} className={inputClass} {...input} />
      <Icon name={icon} />
    </div>
  );
}

/**
 * EnquiryCard
 *
 * The bulk enquiry form as a compact dark card with a gold outline and icon-led fields. One general
 * form, used by the home page enquiry section and the site-wide enquiry popup, so both look and
 * behave the same. Posts to /api/enquiry. Nothing is ever prefilled.
 *
 * - source: the page the visitor was on, sent quietly so the team knows where the enquiry came from.
 * - onClose: when given, the confirmation offers "Close" instead of "Send another enquiry".
 * - bare: no card chrome or heading of its own (the popup frame is the card).
 */
export default function EnquiryCard({ source, onClose, bare = false }) {
  const id = useId().replace(/:/g, "");
  const [form, setForm] = useState(EMPTY);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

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
        body: JSON.stringify({ ...form, ...(source ? { source } : {}) }),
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

  const card = bare ? "" : "bg-crown-green-dark border border-crown-gold/70 rounded-panel p-5 sm:p-7";

  // ---- Confirmation -------------------------------------------------------------------------
  if (isSubmitted) {
    return (
      <div className={card}>
        <div role="status" className="py-8 text-center">
          <svg viewBox="0 0 52 52" className="mx-auto w-14 h-14 text-crown-gold" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <circle cx="26" cy="26" r="24" className="opacity-40" />
            <path d="M14 27l8 8 16-17" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <h3 className="mt-5 text-xl font-bold text-white">Thank you for your enquiry</h3>
          <p className="mt-2 text-sm text-white/75">We will get back to you shortly with a volume quotation.</p>
          <button
            type="button"
            onClick={() => {
              if (onClose) {
                onClose();
              } else {
                setForm(EMPTY);
                setIsSubmitted(false);
              }
            }}
            className="mt-6 inline-flex items-center justify-center px-6 h-11 rounded-control text-xs font-bold uppercase tracking-[0.16em] border border-crown-gold text-crown-gold-soft hover:bg-crown-gold hover:text-crown-green-dark transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold focus-visible:ring-offset-2 focus-visible:ring-offset-crown-green-dark"
          >
            {onClose ? "Close" : "Send another enquiry"}
          </button>
        </div>
      </div>
    );
  }

  // ---- The form -----------------------------------------------------------------------------
  return (
    <div className={card}>
      {!bare && (
        <div className="mb-6">
          <h3 className="text-2xl font-bold tracking-tight text-white">
            Request a <span className="text-crown-gold">Quotation</span>
          </h3>
          <span aria-hidden="true" className="mt-2 block h-0.5 w-10 bg-crown-gold" />
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Field id={`${id}-name`} icon="user" label="Full name *" name="name" type="text" required autoComplete="name" value={form.name} onChange={handleChange} />
          <Field id={`${id}-email`} icon="mail" label="Work email *" name="email" type="email" required autoComplete="email" value={form.email} onChange={handleChange} />
          <Field id={`${id}-phone`} icon="phone" label="Phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={handleChange} />
          <Field id={`${id}-company`} icon="building" label="Company" name="company" type="text" autoComplete="organization" value={form.company} onChange={handleChange} />
          <Field id={`${id}-budget`} icon="tag" label="Budget per gift *" name="budget" type="text" required value={form.budget} onChange={handleChange} />
          <Field id={`${id}-quantity`} icon="hash" label="Number of gifts *" name="quantity" type="text" required value={form.quantity} onChange={handleChange} />

        </div>

        <label htmlFor={`${id}-consent`} className="flex items-start gap-3 pt-1 cursor-pointer">
          <input
            id={`${id}-consent`}
            name="consent"
            type="checkbox"
            required
            checked={form.consent}
            onChange={handleChange}
            className="mt-0.5 w-4 h-4 accent-crown-gold cursor-pointer shrink-0"
          />
          <span className="text-xs leading-relaxed text-white/70">
            By proceeding, I agree to the{" "}
            <Link href="/terms-conditions" target="_blank" rel="noopener noreferrer" className="text-crown-gold-soft underline underline-offset-2 hover:text-crown-gold">
              T&amp;C
            </Link>{" "}
            and{" "}
            <Link href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-crown-gold-soft underline underline-offset-2 hover:text-crown-gold">
              Privacy Policy
            </Link>
            . Yes, I would like to receive updates via{" "}
            <span className="whitespace-nowrap">
              WhatsApp. <span className="text-crown-gold">*</span>
            </span>
          </span>
        </label>

        {errorMessage && (
          <div role="alert" className="p-3 rounded-control bg-rose-950/50 border border-rose-400/40 text-rose-200 text-xs leading-snug">
            {errorMessage}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="group w-full inline-flex items-center justify-center gap-3 h-[52px] rounded-control text-xs font-bold uppercase tracking-[0.16em] bg-crown-gold hover:bg-crown-gold-soft text-crown-green-dark transition-colors cursor-pointer disabled:opacity-75 focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold-soft focus-visible:ring-offset-2 focus-visible:ring-offset-crown-green-dark"
        >
          <span>{isSubmitting ? "Sending..." : "Request a quotation"}</span>
          <svg viewBox="0 0 24 24" className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>

        {/* Honeypot: hidden from people and assistive tech. Kept last so focus starts on the first real field. */}
        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
          <label htmlFor={`${id}-website`}>Leave this field empty</label>
          <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={handleChange} />
        </div>
      </form>
    </div>
  );
}
