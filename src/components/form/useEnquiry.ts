"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { storageAllowed } from "@/lib/consent";
import { business, whatsappLink } from "@/content/site";
import { formatDateLong } from "@/lib/format";

/* =============================================================================
   THE ENQUIRY — shared logic behind every preview's form.
   -----------------------------------------------------------------------------
   The current site takes enquiries, not payments: a short form, then the team
   confirms by WhatsApp or email. So does this one. Submitting validates, then
   opens WhatsApp (or the mail app) with the whole request written out, so
   nothing is lost and there is no server to fail.

   The draft is kept in localStorage only when cookies were allowed, and is
   deleted the moment they are declined (lib/consent.ts).
   ========================================================================== */

export type Enquiry = {
  name: string;
  email: string;
  phone: string;
  tour: string;
  date: string;
  travelers: string;
  message: string;
};

const EMPTY: Enquiry = { name: "", email: "", phone: "", tour: "", date: "", travelers: "", message: "" };
const DRAFT_KEY = "bmt.enquiry-draft.v1";

export const travelerOptions = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"].map((v) => ({
  value: v,
  label: v === "1" ? "1 traveller" : `${v} travellers`,
}));

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export function useEnquiry(initial: Partial<Enquiry> = {}) {
  const [values, setValues] = useState<Enquiry>({ ...EMPTY, ...initial });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [sent, setSent] = useState<null | "whatsapp" | "email">(null);

  // Restore a draft (only if allowed), but never over a tour preselected by the page.
  useEffect(() => {
    if (!storageAllowed()) return;
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return;
      const draft = JSON.parse(raw) as Partial<Enquiry>;
      setValues((v) => ({ ...v, ...draft, ...(initial.tour ? { tour: initial.tour } : {}) }));
    } catch {
      /* ignore */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!storageAllowed()) return;
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(values));
    } catch {
      /* ignore */
    }
  }, [values]);

  const set = useCallback(<K extends keyof Enquiry>(key: K, value: Enquiry[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }, []);

  const validate = useCallback((): boolean => {
    const e: EnquiryErrors = {};
    if (!values.name.trim()) e.name = "Please tell us your name.";
    if (!values.email.trim() && !values.phone.trim()) e.email = "An email or a phone number, so we can reply.";
    if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) e.email = "That email doesn't look complete.";
    if (!values.date) e.date = "Pick a date — an approximate one is fine.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }, [values]);

  const text = useMemo(() => {
    const lines = [
      `Hi ${business.name}, I'd like to book a tour.`,
      "",
      `Name: ${values.name}`,
      values.tour && `Tour: ${values.tour}`,
      values.date && `Date: ${formatDateLong(values.date)}`,
      values.travelers && `Travellers: ${values.travelers}`,
      values.email && `Email: ${values.email}`,
      values.phone && `Phone: ${values.phone}`,
      values.message && `\n${values.message}`,
    ];
    return lines.filter(Boolean).join("\n");
  }, [values]);

  const sendWhatsApp = useCallback(() => {
    if (!validate()) return false;
    window.open(whatsappLink(text), "_blank", "noopener");
    setSent("whatsapp");
    return true;
  }, [validate, text]);

  const sendEmail = useCallback(() => {
    if (!validate()) return false;
    const subject = `Tour enquiry${values.tour ? ` — ${values.tour}` : ""}`;
    window.location.href = `mailto:${business.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    setSent("email");
    return true;
  }, [validate, text, values.tour]);

  const reset = useCallback(() => {
    setValues({ ...EMPTY, ...initial });
    setSent(null);
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      /* ignore */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { values, set, errors, sent, sendWhatsApp, sendEmail, reset };
}
