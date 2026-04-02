"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

interface FormData {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

const INITIAL: FormData = {
  name: "",
  phone: "",
  email: "",
  service: "",
  message: "",
};

const SERVICE_OPTIONS = [
  "Pressure Washing",
  "Exterior Painting",
  "Interior Painting",
  "Coating & Sealing",
  "Multiple Services",
  "Not Sure Yet",
];

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(INITIAL);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // In production, wire this to an API route, email service, or form handler.
    // For now, show a confirmation so the form is functional.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
          <Send className="h-5 w-5 text-green-700" />
        </div>
        <h3 className="text-xl font-bold text-charcoal">
          Quote Request Received
        </h3>
        <p className="mt-2 text-warm-gray">
          We&apos;ll get back to you shortly. If you need a faster response,
          call us directly at{" "}
          <a
            href={BUSINESS.phoneHref}
            className="font-semibold text-crimson hover:underline"
          >
            {BUSINESS.phone}
          </a>
          .
        </p>
        <button
          type="button"
          className="mt-6 text-sm font-medium text-crimson hover:underline"
          onClick={() => {
            setSubmitted(false);
            setForm(INITIAL);
          }}
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name */}
      <div>
        <label
          htmlFor="name"
          className="mb-1.5 block text-sm font-medium text-charcoal"
        >
          Name <span className="text-crimson">*</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          value={form.name}
          onChange={handleChange}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-charcoal transition-colors focus:border-crimson focus:ring-2 focus:ring-crimson/20 focus:outline-none"
          placeholder="Your name"
        />
      </div>

      {/* Phone */}
      <div>
        <label
          htmlFor="phone"
          className="mb-1.5 block text-sm font-medium text-charcoal"
        >
          Phone <span className="text-crimson">*</span>
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          required
          value={form.phone}
          onChange={handleChange}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-charcoal transition-colors focus:border-crimson focus:ring-2 focus:ring-crimson/20 focus:outline-none"
          placeholder="(555) 123-4567"
        />
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="email"
          className="mb-1.5 block text-sm font-medium text-charcoal"
        >
          Email <span className="text-warm-gray font-normal">(optional)</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-charcoal transition-colors focus:border-crimson focus:ring-2 focus:ring-crimson/20 focus:outline-none"
          placeholder="you@example.com"
        />
      </div>

      {/* Service */}
      <div>
        <label
          htmlFor="service"
          className="mb-1.5 block text-sm font-medium text-charcoal"
        >
          What do you need?
        </label>
        <select
          id="service"
          name="service"
          value={form.service}
          onChange={handleChange}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-charcoal transition-colors focus:border-crimson focus:ring-2 focus:ring-crimson/20 focus:outline-none"
        >
          <option value="">Select a service</option>
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block text-sm font-medium text-charcoal"
        >
          Tell us about your project{" "}
          <span className="text-warm-gray font-normal">(optional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          value={form.message}
          onChange={handleChange}
          className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 text-charcoal transition-colors focus:border-crimson focus:ring-2 focus:ring-crimson/20 focus:outline-none"
          placeholder="E.g., exterior of 2-story house needs painting, driveway pressure wash..."
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-crimson px-6 py-4 text-base font-bold text-white transition-colors hover:bg-crimson-dark"
        data-track="contact-form-submit"
      >
        Request My Free Quote
      </button>

      <p className="text-center text-xs text-warm-gray">
        No spam. No obligation. We&apos;ll reach out to schedule your free
        on-site estimate.
      </p>
    </form>
  );
}
