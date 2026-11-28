"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { site } from "@/data/site";

/**
 * Contact form. Submits to /api/contact (server-side validation, honeypot,
 * rate limiting). If no email provider is configured on the server, the API
 * returns a clear message and this form shows a mailto fallback instead of
 * pretending the message was delivered.
 */
export default function ContactForm() {
  const [status, setStatus] = useState<
    { kind: "idle" } | { kind: "sending" } | { kind: "success"; message: string } | { kind: "error"; message: string }
  >({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Capture the form element NOW: after any await, React sets
    // e.currentTarget to null, so e.currentTarget.reset() later would
    // throw and turn a successful send into an error message.
    const formEl = e.currentTarget;
    setStatus({ kind: "sending" });
    const form = new FormData(formEl);
    // One key per submit: if the first attempt actually sent the mail but
    // its success reply was lost, the retry reuses this key and the server
    // answers from its cache instead of sending a second mail.
    const idempotencyKey = crypto.randomUUID();
    const payload = JSON.stringify({
      name: form.get("name"),
      email: form.get("email"),
      subject: form.get("subject"),
      message: form.get("message"),
      website: form.get("website"), // honeypot — leave empty
      idempotencyKey,
    });
    // The success reply sometimes gets lost on the way back to the browser
    // even though the mail was sent — retry twice before showing an error.
    let lastError = "";
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
        });
        const data = (await res.json()) as { message?: string; mailto?: string };
        if (res.ok) {
          setStatus({ kind: "success", message: data.message ?? "Thank you — your message was sent." });
          formEl.reset();
          return;
        }
        // A real server error (validation, rate limit, delivery failure):
        // show it right away instead of retrying.
        setStatus({
          kind: "error",
          message: data.message ?? "Something went wrong. Please try again or email directly.",
        });
        return;
      } catch {
        lastError = `Could not reach the server. Please email ${site.email} directly.`;
        if (attempt < 2) {
          await new Promise((resolve) => setTimeout(resolve, 1000));
        }
      }
    }
    setStatus({ kind: "error", message: lastError });
  }

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white";

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate={false}>
      {/* Honeypot field — hidden from real users, catches simple bots. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
            Name *
          </label>
          <input id="name" name="name" required minLength={2} maxLength={100} autoComplete="name" placeholder="Your name" className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
            Email *
          </label>
          <input id="email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@company.com" className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
          Subject *
        </label>
        <input id="subject" name="subject" required minLength={3} maxLength={150} placeholder="What would you like to automate?" className={inputClass} />
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
          Message *
        </label>
        <textarea id="message" name="message" required minLength={10} maxLength={5000} rows={6} placeholder="Tell me about the process you want to automate…" className={inputClass} />
      </div>

      <button
        type="submit"
        disabled={status.kind === "sending"}
        className="w-full rounded-full bg-teal-600 px-6 py-3 font-semibold text-white transition hover:bg-teal-700 disabled:opacity-60 sm:w-auto"
      >
        {status.kind === "sending" ? "Sending…" : "Send Message"}
      </button>

      {status.kind === "success" ? (
        <p role="status" className="rounded-lg bg-teal-50 p-3 text-sm text-teal-800 dark:bg-teal-900/30 dark:text-teal-200">
          {status.message}
        </p>
      ) : null}
      {status.kind === "error" ? (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800 dark:bg-red-900/30 dark:text-red-200">
          {status.message}{" "}
          <a href={`mailto:${site.email}`} className="font-semibold underline">
            Email {site.email}
          </a>
        </p>
      ) : null}
    </form>
  );
}
