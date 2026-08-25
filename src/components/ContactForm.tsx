"use client";

import { ArrowRight, LoaderCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import { contactSchema, enquiryTypes, type ContactInput } from "@/lib/contact-schema";

type FieldErrors = Partial<Record<keyof ContactInput, string>>;

export function ContactForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrors({});
    setStatusMessage("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof ContactInput;
        if (!nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      setStatus("error");
      setStatusMessage("Please review the highlighted fields.");
      const firstError = form.querySelector<HTMLElement>(`[name="${Object.keys(nextErrors)[0]}"]`);
      firstError?.focus();
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const result = await response.json() as { message?: string };
      if (!response.ok) throw new Error(result.message || "Your enquiry could not be sent.");
      form.reset();
      setStatus("success");
      setStatusMessage("Thank you. Your enquiry has been sent to Sami.");
    } catch (error) {
      setStatus("error");
      setStatusMessage(error instanceof Error ? error.message : "Your enquiry could not be sent. Please try email or phone instead.");
    }
  }

  const errorFor = (field: keyof ContactInput) => errors[field] ? `${field}-error` : undefined;

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Name <span aria-hidden="true">*</span></label>
          <input id="name" name="name" autoComplete="name" maxLength={80} aria-invalid={Boolean(errors.name)} aria-describedby={errorFor("name")} />
          {errors.name ? <p id="name-error" className="field-error">{errors.name}</p> : null}
        </div>
        <div className="field">
          <label htmlFor="email">Email <span aria-hidden="true">*</span></label>
          <input id="email" name="email" type="email" autoComplete="email" maxLength={160} aria-invalid={Boolean(errors.email)} aria-describedby={errorFor("email")} />
          {errors.email ? <p id="email-error" className="field-error">{errors.email}</p> : null}
        </div>
        <div className="field">
          <label htmlFor="phone">Phone <span>Optional</span></label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={40} aria-invalid={Boolean(errors.phone)} aria-describedby={errorFor("phone")} />
          {errors.phone ? <p id="phone-error" className="field-error">{errors.phone}</p> : null}
        </div>
        <div className="field">
          <label htmlFor="organization">Organisation <span>Optional</span></label>
          <input id="organization" name="organization" autoComplete="organization" maxLength={120} aria-invalid={Boolean(errors.organization)} aria-describedby={errorFor("organization")} />
          {errors.organization ? <p id="organization-error" className="field-error">{errors.organization}</p> : null}
        </div>
      </div>
      <div className="field">
        <label htmlFor="enquiryType">Enquiry type <span aria-hidden="true">*</span></label>
        <select id="enquiryType" name="enquiryType" defaultValue="" aria-invalid={Boolean(errors.enquiryType)} aria-describedby={errorFor("enquiryType")}>
          <option value="" disabled>Select one</option>
          {enquiryTypes.map((type) => <option key={type} value={type}>{type}</option>)}
        </select>
        {errors.enquiryType ? <p id="enquiryType-error" className="field-error">{errors.enquiryType}</p> : null}
      </div>
      <div className="field">
        <label htmlFor="message">Message <span aria-hidden="true">*</span></label>
        <textarea id="message" name="message" rows={7} minLength={20} maxLength={3000} aria-invalid={Boolean(errors.message)} aria-describedby={errorFor("message")} />
        {errors.message ? <p id="message-error" className="field-error">{errors.message}</p> : null}
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="form-actions">
        <button className="button button--primary" type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? <><LoaderCircle className="spinner" aria-hidden="true" /> Sending</> : <>Send enquiry <ArrowRight aria-hidden="true" /></>}
        </button>
        <p className={`form-status form-status--${status}`} role="status" aria-live="polite">{statusMessage}</p>
      </div>
    </form>
  );
}
