"use client";

import { useState } from "react";
import Link from "next/link";
import { CONTACT_EMAIL, LOCATIONS } from "@/lib/content";

const field =
  "w-full rounded-2xl border border-ink/15 bg-paper px-4 py-2.5 text-[0.95rem] sm:py-3 text-ink placeholder:text-ink-mute/70 outline-none transition-colors focus:border-ink/50";
const label = "mb-1.5 block text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-ink-mute";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "sent") {
    return (
      <div className="card-soft border border-ink/8 bg-sage p-8 text-center">
        <p className="font-display text-2xl font-semibold">Thanks, we got it.</p>
        <p className="mt-2 text-ink-soft">
          We&apos;ll get back to you soon. For anything urgent, call your salon directly.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn-pill-outline mt-6 px-7 py-3 text-sm"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card-soft flex h-full flex-col border border-ink/8 bg-cream p-5 sm:p-8">
      <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-5">
        <div>
          <label htmlFor="c-name" className={label}>Name</label>
          <input id="c-name" name="name" required maxLength={120} autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="c-email" className={label}>Email</label>
          <input id="c-email" name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor="c-phone" className={label}>Phone</label>
          <input
            id="c-phone"
            name="phone"
            type="tel"
            maxLength={40}
            autoComplete="tel"
            aria-describedby="c-phone-sms"
            className={field}
          />
        </div>
        <div>
          <label htmlFor="c-salon" className={label}>Salon</label>
          <select id="c-salon" name="salon" defaultValue="" className={field}>
            <option value="">Not sure / general</option>
            {LOCATIONS.map((l) => (
              <option key={l.id} value={l.id}>
                {l.street} · {l.neighborhood}
              </option>
            ))}
          </select>
        </div>
        {/* honeypot, hidden from people */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="c-company">Company</label>
          <input id="c-company" name="company" tabIndex={-1} autoComplete="off" />
        </div>
      </div>
      <div className="mt-3.5 flex flex-1 flex-col sm:mt-5">
        <label htmlFor="c-message" className={label}>Message</label>
        <textarea id="c-message" name="message" required rows={4} maxLength={4000} className={`${field} min-h-[7rem] flex-1 sm:min-h-[10rem]`} />
      </div>
      {/* SMS consent disclosure: required on every form that collects a phone number
          (Boulevard / The Campaign Registry 10DLC rules). Keep the STOP / HELP /
          rates / frequency / privacy-link elements if you edit the wording. */}
      <p id="c-phone-sms" className="mt-3.5 text-xs leading-relaxed text-ink-mute sm:mt-4">
        Phone is optional. By entering your phone number, you agree to receive text
        messages from Dramatics NYC about your request. Message &amp; data rates may apply.
        Message frequency may vary. Reply HELP for help or STOP to opt out at any time. See
        our{" "}
        <Link href="/privacy" className="link-underline text-ink">
          Privacy Policy
        </Link>
        .
      </p>
      {status === "error" && (
        <p role="alert" className="mt-4 text-sm font-semibold text-coral">
          {error}
        </p>
      )}
      <div className="mt-5 flex flex-wrap items-center gap-4 sm:mt-6">
        <button type="submit" disabled={status === "sending"} className="btn-flow px-9 py-3.5 text-[0.95rem] disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <span className="text-sm text-ink-mute">
          or <a href={`mailto:${CONTACT_EMAIL}`} className="link-underline text-ink">email us</a>
        </span>
      </div>
    </form>
  );
}
