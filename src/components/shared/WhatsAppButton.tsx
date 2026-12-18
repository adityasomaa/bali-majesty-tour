"use client";

import { useConsent } from "@/components/shared/ConsentProvider";
import { whatsappLink } from "@/content/site";

/** The floating chat button the current site also has (Joinchat). */
export function WhatsAppButton() {
  const { banner } = useConsent();
  return (
    <a
      href={whatsappLink("Hi Bali Majesty Tour, I'd like to ask about a tour.")}
      target="_blank"
      rel="noopener"
      aria-label="Chat with us on WhatsApp"
      className={`z-sticky-header fixed right-4 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-[bottom,transform] duration-300 hover:scale-105 sm:right-6 ${banner ? "bottom-[calc(13rem+1rem)] md:bottom-6" : "bottom-4 sm:bottom-6"}`}
    >
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">
        <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35ZM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.44 9.44 0 0 1-1.45-5.03c0-5.22 4.25-9.47 9.48-9.47 2.53 0 4.91.99 6.7 2.78a9.4 9.4 0 0 1 2.77 6.7c0 5.23-4.25 9.47-9.47 9.47Zm8.06-17.53A11.33 11.33 0 0 0 12.04.63C5.76.63.66 5.73.66 12c0 2 .52 3.96 1.52 5.69L.57 23.37l5.82-1.53a11.36 11.36 0 0 0 5.65 1.44h.01c6.27 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.9-3.33-8.04Z" />
      </svg>
    </a>
  );
}
