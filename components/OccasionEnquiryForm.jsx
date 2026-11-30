"use client";

import { useState } from "react";

const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  company: "",
  budget: "",
  quantity: "",
  consent: false,
  website: "", // honeypot, must stay empty
};

const NEXT_STEPS = [
  "Tell us what you need, how many and your budget.",
  "We reply with suggestions and a volume quotation.",
  "You approve, and we brand, pack and deliver.",
];

const labelClass = "block text-[11px] font-semibold uppercase tracking-[0.1em] text-crown-forest mb-1.5";
const inputClass =
  "w-full px-3.5 py-3 border border-crown-border/70 focus:border-crown-gold focus:ring-2 focus:ring-crown-gold/25 text-sm text-crown-forest bg-white placeholder:text-stone-400 outline-none transition-all";

export default function OccasionEnquiryForm() {
  const [formData, setFormData] = useState(EMPTY_FORM);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setIsSubmitted(true);
      } else {
        setErrorMessage(
          data.message || "Unable to send enquiry. Please check your inputs and try again."
        );
      }
    } catch (err) {
      console.error("Submission error:", err);
      setErrorMessage(
        "Network connection error. Please try again or email us directly at info@crownleaf.co."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="enquiry" aria-label="Bulk gifting enquiry" className="bg-crown-green py-14 sm:py-16 lg:py-20">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left: what happens next and direct contact */}
        <div className="lg:col-span-5 text-white">
          <span className="block text-[11px] font-bold uppercase tracking-[0.24em] text-crown-gold-soft mb-3">
            Bulk and Corporate Enquiry
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-bold tracking-tight leading-[1.15] text-balance">
            Tell us what you need. We will send a volume quotation.
          </h2>

          <ol className="mt-8 border-t border-white/20">
            {NEXT_STEPS.map((step, i) => (
              <li key={step} className="flex gap-4 py-4 border-b border-white/20">
                <span className="text-lg font-bold text-crown-gold-soft leading-none tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-sm text-white/85 leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>

          <p className="mt-8 text-sm text-white/75">Prefer to talk? Reach us directly:</p>
          <ul className="mt-3 space-y-2 text-sm font-semibold">
            <li>
              <a href="tel:+917760775875" className="hover:text-crown-gold-soft transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold-soft">
                +91 77607 75875
              </a>
            </li>
            <li>
              <a href="mailto:info@crownleaf.co" className="hover:text-crown-gold-soft transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold-soft">
                info@crownleaf.co
              </a>
            </li>
          </ul>
        </div>

        {/* Right: the form */}
        <div className="lg:col-span-7 bg-white p-5 sm:p-8 lg:p-10">
          {isSubmitted ? (
            <div role="status" className="py-10 text-center space-y-4">
              <h3 className="text-xl font-bold text-crown-forest">Thank you for your enquiry</h3>
              <p className="text-sm text-crown-ink/75">We will get back to you shortly with a volume quotation.</p>
              <button
                type="button"
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData(EMPTY_FORM);
                }}
                className="inline-flex items-center justify-center px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] bg-crown-green text-white hover:bg-crown-green-dark transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold focus-visible:ring-offset-2"
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Honeypot: hidden from people and assistive tech */}
              <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                <label htmlFor="occasion-website">Leave this field empty</label>
                <input id="occasion-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={formData.website} onChange={handleChange} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="occasion-name" className={labelClass}>
                    Name <span className="text-crown-gold-hover">*</span>
                  </label>
                  <input id="occasion-name" name="name" type="text" required autoComplete="name" placeholder="Your name" value={formData.name} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="occasion-email" className={labelClass}>
                    Email <span className="text-crown-gold-hover">*</span>
                  </label>
                  <input id="occasion-email" name="email" type="email" required autoComplete="email" placeholder="Work email" value={formData.email} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="occasion-phone" className={labelClass}>
                    Phone
                  </label>
                  <input id="occasion-phone" name="phone" type="tel" autoComplete="tel" placeholder="Phone number" value={formData.phone} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="occasion-company" className={labelClass}>
                    Company
                  </label>
                  <input id="occasion-company" name="company" type="text" autoComplete="organization" placeholder="Company name" value={formData.company} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="occasion-budget" className={labelClass}>
                    Budget per gift <span className="text-crown-gold-hover">*</span>
                  </label>
                  <input id="occasion-budget" name="budget" type="text" required placeholder="e.g. ₹1000" value={formData.budget} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="occasion-quantity" className={labelClass}>
                    Number of gifts <span className="text-crown-gold-hover">*</span>
                  </label>
                  <input id="occasion-quantity" name="quantity" type="text" required placeholder="e.g. 50" value={formData.quantity} onChange={handleChange} className={inputClass} />
                </div>
              </div>

              <label htmlFor="occasion-consent" className="flex items-start gap-3 cursor-pointer">
                <input
                  id="occasion-consent"
                  name="consent"
                  type="checkbox"
                  required
                  checked={formData.consent}
                  onChange={handleChange}
                  className="mt-0.5 w-4 h-4 accent-crown-gold cursor-pointer shrink-0"
                />
                <span className="text-xs leading-relaxed text-crown-ink/75">
                  By proceeding, I agree to the T&amp;C and Privacy Policy. Yes, I would like to receive updates via WhatsApp.{" "}
                  <span className="text-crown-gold-hover">*</span>
                </span>
              </label>

              {errorMessage && (
                <div role="alert" className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs leading-snug">
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 text-xs font-bold uppercase tracking-[0.16em] bg-crown-green hover:bg-crown-green-dark text-white transition-colors cursor-pointer disabled:opacity-75 focus:outline-none focus-visible:ring-2 focus-visible:ring-crown-gold focus-visible:ring-offset-2"
              >
                {isSubmitting ? "Sending..." : "Send enquiry"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
