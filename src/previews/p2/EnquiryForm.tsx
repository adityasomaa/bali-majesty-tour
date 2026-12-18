"use client";

import { useId, type ReactNode } from "react";
import { DateField } from "@/components/form/DateField";
import { Listbox } from "@/components/form/Listbox";
import { travelerOptions, useEnquiry, type Enquiry } from "@/components/form/useEnquiry";
import { BtnButton } from "./ui";

function Field({ id, label, error, children, className }: { id: string; label: string; error?: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-[14px] text-[#121212]">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-[13px] text-[#121212]">
          <span aria-hidden="true" className="mr-1 inline-block size-1.5 rounded-full bg-gold align-middle" />
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Marwa's form card on top of the shared enquiry logic. Submitting opens
 * WhatsApp with the request written out; "send by email" opens the mail app.
 */
export function EnquiryForm({
  tours,
  tour,
  compact = false,
  submitLabel = "Reserve Your Spot",
}: {
  tours: { value: string; label: string }[];
  tour?: string;
  compact?: boolean;
  submitLabel?: string;
}) {
  const { values, set, errors, sent, sendWhatsApp, sendEmail, reset } = useEnquiry(tour ? { tour } : {});
  const uid = useId();
  const id = (k: keyof Enquiry) => `${uid}-${k}`;
  const err = (k: keyof Enquiry) => (errors[k] ? { "aria-invalid": true as const, "aria-describedby": `${id(k)}-err` } : {});

  if (sent) {
    return (
      <div className="rounded-[16px] bg-white p-6" role="status">
        <p className="text-[18px] tracking-[-0.03em] text-[#121212]">Your request is ready in {sent === "whatsapp" ? "WhatsApp" : "your email app"}.</p>
        <p className="mt-2 text-[14px] text-[#404040]">Send it there and we will confirm the details with you. Nothing was booked or paid yet.</p>
        <button type="button" onClick={reset} className="mt-4 cursor-pointer text-[14px] text-[#121212] underline decoration-gold decoration-2 underline-offset-4">
          Start a new enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        sendWhatsApp();
      }}
      className="p2-form flex flex-col gap-5"
    >
      <div className="grid gap-x-2.5 gap-y-5 sm:grid-cols-2">
        <Field id={id("name")} label="Name" error={errors.name}>
          <input id={id("name")} className="p2-input" autoComplete="name" placeholder="Your name" value={values.name} onChange={(e) => set("name", e.target.value)} {...err("name")} />
        </Field>
        <Field id={id("email")} label="Email" error={errors.email}>
          <input id={id("email")} type="email" className="p2-input" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={(e) => set("email", e.target.value)} {...err("email")} />
        </Field>
        <Field id={id("phone")} label="Phone / WhatsApp" className={compact ? "sm:col-span-2" : undefined}>
          <input id={id("phone")} type="tel" className="p2-input" autoComplete="tel" placeholder="+44 7700 900123" value={values.phone} onChange={(e) => set("phone", e.target.value)} />
        </Field>
        {!compact && (
          <Field id={id("tour")} label="Select your tour">
            <Listbox id={id("tour")} label="Select your tour" value={values.tour} options={tours} onChange={(v) => set("tour", v)} placeholder="Choose a tour" />
          </Field>
        )}
        <Field id={id("date")} label="Preferred date" error={errors.date}>
          <DateField id={id("date")} label="Preferred date" value={values.date} onChange={(v) => set("date", v)} invalid={!!errors.date} describedBy={errors.date ? `${id("date")}-err` : undefined} />
        </Field>
        <Field id={id("travelers")} label="Number of travellers">
          <Listbox id={id("travelers")} label="Number of travellers" value={values.travelers} options={travelerOptions} onChange={(v) => set("travelers", v)} placeholder="How many?" />
        </Field>
        {!compact && (
          <Field id={id("message")} label="Message" className="sm:col-span-2">
            <textarea id={id("message")} className="p2-input" placeholder="Hotel area, pick-up time, anything we should know" value={values.message} onChange={(e) => set("message", e.target.value)} />
          </Field>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <BtnButton type="submit">{submitLabel}</BtnButton>
        <button type="button" onClick={sendEmail} className="cursor-pointer text-[14px] text-[#404040] underline underline-offset-4 hover:text-[#121212]">
          or send by email
        </button>
      </div>
      <p className="text-[13px] leading-[1.35] text-[#595959]">Opens WhatsApp with your request written out. We confirm availability before anything is paid.</p>
    </form>
  );
}
