"use client";

import { useId, type FormEvent } from "react";
import { DateField } from "@/components/form/DateField";
import { Listbox } from "@/components/form/Listbox";
import { travelerOptions, useEnquiry } from "@/components/form/useEnquiry";
import { clsx } from "@/lib/clsx";
import { Eyebrow } from "./ui";


/** The template's booking form card, on top of the shared enquiry logic. */
export function EnquiryForm({
  tour,
  eyebrow = "Send an enquiry",
  title = "Plan Your Bali Trip",
  intro = "Tell us what you'd like to do. We confirm availability and the final price by WhatsApp or email — nothing is charged here.",
  headingLevel = 2,
  tourOptions,
}: {
  tourOptions: { value: string; label: string }[];
  tour?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  headingLevel?: 2 | 3;
}) {
  const { values, set, errors, sent, sendWhatsApp, sendEmail } = useEnquiry(tour ? { tour } : {});
  const id = useId();
  const H = headingLevel === 2 ? "h2" : "h3";

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendWhatsApp();
  };

  const err = (k: keyof typeof errors) =>
    errors[k] ? (
      <p id={`${id}-${k}-err`} className="p3-err">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="flex flex-col gap-7 rounded-[28px] border border-[var(--p3-hair)] bg-[var(--p3-card)] p-5 min-[810px]:p-6 min-[1200px]:p-10"
    >
      <div className="flex flex-col items-start gap-[18px]">
        <Eyebrow>{eyebrow}</Eyebrow>
        <H className="p3-h2">{title}</H>
        <p className="p3-body p3-muted">{intro}</p>
      </div>

      <div className="grid grid-cols-1 gap-x-4 gap-y-[18px] min-[600px]:grid-cols-2">
        <div>
          <label className="p3-label" htmlFor={`${id}-name`}>
            Full name
          </label>
          <input
            id={`${id}-name`}
            className="p3-input"
            autoComplete="name"
            placeholder="Your name"
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            aria-invalid={!!errors.name || undefined}
            aria-describedby={errors.name ? `${id}-name-err` : undefined}
          />
          {err("name")}
        </div>
        <div>
          <label className="p3-label" htmlFor={`${id}-email`}>
            Email address
          </label>
          <input
            id={`${id}-email`}
            type="email"
            className="p3-input"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={!!errors.email || undefined}
            aria-describedby={errors.email ? `${id}-email-err` : undefined}
          />
          {err("email")}
        </div>
        <div>
          <label className="p3-label" htmlFor={`${id}-phone`}>
            Phone / WhatsApp (optional)
          </label>
          <input
            id={`${id}-phone`}
            type="tel"
            className="p3-input"
            autoComplete="tel"
            placeholder="+62 …"
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
          />
        </div>
        <div>
          <span className="p3-label" id={`${id}-trav-l`}>
            Number of travellers
          </span>
          <Listbox
            label="Number of travellers"
            value={values.travelers}
            options={travelerOptions}
            onChange={(v) => set("travelers", v)}
            placeholder="Select travellers"
          />
        </div>
        <div className="min-[600px]:col-span-2">
          <span className="p3-label">Tour</span>
          <Listbox
            label="Tour"
            value={values.tour}
            options={tourOptions}
            onChange={(v) => set("tour", v)}
            placeholder="Choose a tour (optional)"
          />
        </div>
        <div className="min-[600px]:col-span-2">
          <span className="p3-label">Tour date</span>
          <DateField
            id={`${id}-date`}
            label="Tour date"
            value={values.date}
            onChange={(v) => set("date", v)}
            invalid={!!errors.date}
            describedBy={errors.date ? `${id}-date-err` : undefined}
            placeholder="Choose a date"
          />
          {err("date")}
        </div>
        <div className="min-[600px]:col-span-2">
          <label className="p3-label" htmlFor={`${id}-msg`}>
            Special requests
          </label>
          <textarea
            id={`${id}-msg`}
            className="p3-input"
            placeholder="Hotel, pick-up time, places you'd like to see…"
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
          />
        </div>
      </div>

      <p className="p3-sm p3-muted">
        Sending opens WhatsApp (or your email app) with your request written out. We reply 24/7 and confirm before anything is booked.
      </p>

      <div className="flex flex-col gap-3">
        <button type="submit" className="p3-btn p3-btn--primary p3-btn--block">
          <span>Send on WhatsApp</span>
          <span className="p3-dot" aria-hidden="true" />
        </button>
        <button type="button" onClick={sendEmail} className="p3-btn p3-btn--outline p3-btn--block">
          <span>Send by email instead</span>
          <span className="p3-dot" aria-hidden="true" />
        </button>
      </div>
      <p role="status" className={clsx("p3-sm text-center", sent ? "text-[var(--p3-ink)]" : "sr-only")}>
        {sent === "whatsapp" && "WhatsApp opened with your request — press send there and we'll reply soon."}
        {sent === "email" && "Your email app opened with your request — press send there and we'll reply soon."}
      </p>
    </form>
  );
}
