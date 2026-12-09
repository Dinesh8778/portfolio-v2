"use client";

import { useState } from "react";
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2, Mail } from "lucide-react";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    website: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("idle");
    setErrorMessage("");

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();
    if (
      trimmedName.length < 2 ||
      !trimmedEmail.includes("@") ||
      !trimmedEmail.includes(".") ||
      trimmedMessage.length < 10
    ) {
      setStatus("error");
      setErrorMessage(
        "Please enter your name (min 2 chars), a valid email address, and a message (min 10 chars)."
      );
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          website: formData.website,
        }),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(
          body.error ||
            "Failed to send message. Please email me directly instead."
        );
      }

      setStatus("success");
      setFormData({ name: "", email: "", message: "", website: "" });
      setTimeout(() => setStatus("idle"), 8000);
    } catch (err: unknown) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Failed to send message. Please email me directly instead."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website}
          onChange={handleChange}
        />
      </div>

      <label className="flex flex-col gap-1 w-full">
        <span className="font-label text-label-mono-sm md:text-label-mono uppercase text-light-on-surface dark:text-dark-on-surface">
          Name
        </span>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          value={formData.name}
          onChange={handleChange}
          required
          disabled={loading}
          aria-invalid={status === "error" && formData.name.trim().length < 2}
          aria-describedby={status === "error" ? "contact-form-error" : undefined}
          placeholder="Your full name"
          className="min-h-[44px] w-full px-4 py-2 rounded-sm bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border text-light-on-background dark:text-dark-on-background placeholder:text-light-on-surface-muted dark:placeholder:text-dark-on-surface-muted font-body text-body-md focus:border-cobalt dark:focus:border-dark-secondary focus:ring-1 focus:ring-cobalt dark:focus:ring-dark-secondary focus:outline-none disabled:opacity-60 transition-colors"
        />
      </label>

      <label className="flex flex-col gap-1 w-full">
        <span className="font-label text-label-mono-sm md:text-label-mono uppercase text-light-on-surface dark:text-dark-on-surface">
          Email
        </span>
        <div className="relative flex items-center">
          <Mail
            size={16}
            strokeWidth={1.75}
            className="text-light-on-surface-muted dark:text-dark-on-surface-muted absolute left-3 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={loading}
            aria-invalid={status === "error" && !formData.email.includes("@")}
            aria-describedby={status === "error" ? "contact-form-error" : undefined}
            inputMode="email"
            placeholder="you@domain.com"
            className="min-h-[44px] w-full pl-10 pr-4 py-2 rounded-sm bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border text-light-on-background dark:text-dark-on-background placeholder:text-light-on-surface-muted dark:placeholder:text-dark-on-surface-muted font-body text-body-md focus:border-cobalt dark:focus:border-dark-secondary focus:ring-1 focus:ring-cobalt dark:focus:ring-dark-secondary focus:outline-none disabled:opacity-60 transition-colors"
          />
        </div>
      </label>

      <label className="flex flex-col gap-1 w-full">
        <span className="font-label text-label-mono-sm md:text-label-mono uppercase text-light-on-surface dark:text-dark-on-surface">
          Message
        </span>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          required
          disabled={loading}
          aria-invalid={status === "error" && formData.message.trim().length < 10}
          aria-describedby={status === "error" ? "contact-form-error" : undefined}
          placeholder="Tell me about the project, role, or idea..."
          className="w-full px-4 py-2 rounded-sm bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border text-light-on-background dark:text-dark-on-background placeholder:text-light-on-surface-muted dark:placeholder:text-dark-on-surface-muted font-body text-body-md focus:border-cobalt dark:focus:border-dark-secondary focus:ring-1 focus:ring-cobalt dark:focus:ring-dark-secondary focus:outline-none disabled:opacity-60 transition-colors resize-y"
        />
      </label>

      {status === "success" && (
        <div
          id="contact-form-success"
          className="p-4 rounded-sm bg-success text-on-success font-body text-body-sm flex items-center gap-2"
          role="status"
          aria-live="polite"
        >
          <CheckCircle2 size={18} className="shrink-0" aria-hidden="true" />
          <span>
            Message received. Thank you for reaching out — I will reply shortly.
          </span>
        </div>
      )}

      {status === "error" && (
        <div
          id="contact-form-error"
          className="p-4 rounded-sm bg-error text-on-error font-body text-body-sm flex items-center gap-2"
          role="alert"
        >
          <AlertCircle size={18} className="shrink-0" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <button
          type="submit"
          disabled={loading}
          className="min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-acid-lime text-light-on-accent dark:text-dark-on-accent border border-light-primary dark:border-acid-lime font-body text-label-lg transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-light-primary hover:text-light-on-primary dark:hover:bg-dark-primary dark:hover:text-dark-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 size={16} className="animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
            </>
          )}
        </button>

        <span className="font-label text-label-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
          TYPICAL REPLY: 24H
        </span>
      </div>
    </form>
  );
}
