"use client";

import { useMemo } from "react";
import { Listbox, type Option } from "@/components/form/Listbox";
import { DateField } from "@/components/form/DateField";
import { travelerOptions, useEnquiry, type Enquiry } from "@/components/form/useEnquiry";
import { tours } from "@/content";
import { business } from "@/content/site";
import { clsx } from "@/lib/clsx";

const tourOptions: Option<string>[] = (() => {
  const seen = new Set<string>();
  const out: Option<string>[] = [];
  for (const t of tours) {
    if (seen.has(t.title)) continue;
    seen.add(t.title);
    out.push({ value: t.title, label: t.title });
  }
  return out;
})();

/**
 * The template's enquiry card (contact page and tour detail), wired to the
 * shared enquiry logic: it validates, then opens WhatsApp or email with the
 * whole request written out.
 */
export function EnquiryForm({
  initial,
  title = "Start Planning Your Trip",
  compact,
  idPrefix = "p1-enq",
}: {
  initial?: Partial<Enquiry>;
  title?: string;
  /** Tour-detail variant: the tour is fixed, so no tour picker. */
  compact?: boolean;
  idPrefix?: string;
}) {
  const { values, set, errors, sent, sendWhatsApp, sendEmail, reset } = useEnquiry(initial);
  const options = useMemo(() => {
    if (values.tour && !tourOptions.some((o) => o.value === values.tour))
      return [{ value: values.tour, label: values.tour }, ...tourOptions];
    return tourOptions;
  }, [values.tour]);

  const id = (k: string) => `${idPrefix}-${k}`;
  const err = (k: keyof Enquiry) =>
    errors[k] ? (
      <p id={id(`${k}-err`)} className="p1-error" role="alert">
        {errors[k]}
      </p>
    ) : null;

  if (sent) {
    return (
      <div className="rounded-[28px] bg-white p-8 text-[var(--p1-ink)] max-[767px]:p-6" aria-live="polite">
        <h3 className="p1-h3-22">Your enquiry is ready to send</h3>
        <p className="p1-body mt-3">
          {sent === "whatsapp"
            ? "WhatsApp opened in a new tab with your request written out. Press send there and we will reply as soon as we can."
            : "Your email app opened with your request written out. Press send there and we will reply as soon as we can."}
        </p>
        <button type="button" onClick={reset} className="p1-btn p1-btn--dark mt-6">
          Start a new enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      className="p1-form rounded-[28px] bg-white p-8 text-[var(--p1-ink)] max-[767px]:p-5"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        sendWhatsApp();
      }}
    >
      <h3 className="p1-h3-22">{title}</h3>
      <p className="p1-meta mt-1.5">Fields marked optional can be left empty. We reply by WhatsApp or email.</p>

      <div className="p1-form-grid mt-6">
        <div>
          <label htmlFor={id("name")} className="p1-label">
            Full name
          </label>
          <input
            id={id("name")}
            className="p1-input"
            autoComplete="name"
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            aria-invalid={!!errors.name || undefined}
            aria-describedby={errors.name ? id("name-err") : undefined}
            placeholder="Your name"
          />
          {err("name")}
        </div>
        <div>
          <label htmlFor={id("email")} className="p1-label">
            Email
          </label>
          <input
            id={id("email")}
            type="email"
            className="p1-input"
            autoComplete="email"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={!!errors.email || undefined}
            aria-describedby={errors.email ? id("email-err") : undefined}
            placeholder="you@example.com"
          />
          {err("email")}
        </div>
        <div>
          <label htmlFor={id("phone")} className="p1-label">
            Phone / WhatsApp <span className="font-normal text-[var(--p1-muted)]">(optional)</span>
          </label>
          <input
            id={id("phone")}
            type="tel"
            className="p1-input"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            placeholder="+62 …"
          />
        </div>
        {!compact && (
          <div>
            <span className="p1-label" id={id("tour-label")}>
              Tour <span className="font-normal text-[var(--p1-muted)]">(optional)</span>
            </span>
            <Listbox
              id={id("tour")}
              label="Tour"
              value={values.tour}
              options={options}
              onChange={(v) => set("tour", v)}
              placeholder="Choose a tour"
            />
          </div>
        )}
        <div>
          <label htmlFor={id("date")} className="p1-label">
            Travel date
          </label>
          <DateField
            id={id("date")}
            label="Travel date"
            value={values.date}
            onChange={(v) => set("date", v)}
            invalid={!!errors.date}
            describedBy={errors.date ? id("date-err") : undefined}
          />
          {err("date")}
        </div>
        <div className={clsx(compact && "")}>
          <span className="p1-label" aria-hidden="true">Travellers</span>
          <Listbox
            id={id("travelers")}
            label="Travellers"
            value={values.travelers}
            options={travelerOptions}
            onChange={(v) => set("travelers", v)}
            placeholder="How many of you?"
          />
        </div>
        <div className="p1-span">
          <label htmlFor={id("message")} className="p1-label">
            Message <span className="font-normal text-[var(--p1-muted)]">(optional)</span>
          </label>
          <textarea
            id={id("message")}
            className="p1-input"
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
            placeholder="Hotel area, pick-up time, anything you would like us to know"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <button type="submit" className="p1-btn p1-btn--primary p1-btn--block">
          Send My Enquiry on WhatsApp
        </button>
        <button type="button" onClick={sendEmail} className="p1-btn p1-btn--outline-dark p1-btn--block">
          Send by email instead
        </button>
      </div>
      <p className="mt-4 text-[12.5px] leading-[1.5] text-[var(--p1-muted)]">
        No payment is taken here. We confirm availability first; you can then pay a 30% deposit or pay when you arrive in Bali. Or call {business.phone}.
      </p>
    </form>
  );
}
