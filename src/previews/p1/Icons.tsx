import type { SVGProps } from "react";

/** Phosphor-style line icons (regular weight), drawn inline: no icon dependency. */
type P = SVGProps<SVGSVGElement> & { size?: number };

function Base({ size = 20, children, ...rest }: P & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const IconMail = (p: P) => (
  <Base {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 6 8.5 7 8.5-7" />
  </Base>
);
export const IconPhone = (p: P) => (
  <Base {...p}>
    <path d="M8.4 4.2 6.6 3.3a1.5 1.5 0 0 0-1.8.4L3.5 5.3c-.5.6-.6 1.4-.3 2.1a19.7 19.7 0 0 0 13.4 13.4c.7.3 1.5.2 2.1-.3l1.6-1.3a1.5 1.5 0 0 0 .4-1.8l-.9-1.8a1.5 1.5 0 0 0-1.9-.7l-2.2.9a12 12 0 0 1-6.6-6.6l.9-2.2a1.5 1.5 0 0 0-.7-1.9Z" />
  </Base>
);
export const IconClock = (p: P) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.5 2" />
  </Base>
);
export const IconPin = (p: P) => (
  <Base {...p}>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </Base>
);
export const IconGlobe = (p: P) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
  </Base>
);
export const IconCompass = (p: P) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
  </Base>
);
export const IconCalendar = (p: P) => (
  <Base {...p}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
    <path d="M3.5 9.5h17M8 3v4M16 3v4" />
  </Base>
);
export const IconUsers = (p: P) => (
  <Base {...p}>
    <circle cx="9" cy="8.5" r="3.5" />
    <path d="M2.5 19.5c.9-3 3.4-5 6.5-5s5.6 2 6.5 5" />
    <path d="M15.5 5.3a3.5 3.5 0 0 1 0 6.4M17.5 14.7c2 .6 3.4 2.4 4 4.8" />
  </Base>
);
export const IconCar = (p: P) => (
  <Base {...p}>
    <path d="M3 13.5 5 8.2A2 2 0 0 1 6.9 7h10.2a2 2 0 0 1 1.9 1.2l2 5.3V18a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-1H7v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-4.5Z" />
    <path d="M3 13.5h18M7 15.2h1.5M15.5 15.2H17" />
  </Base>
);
export const IconHeart = (p: P) => (
  <Base {...p}>
    <path d="M12 20s-8-4.6-8-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 8 2.4C20 15.4 12 20 12 20Z" />
  </Base>
);
export const IconShield = (p: P) => (
  <Base {...p}>
    <path d="M12 3 4.5 5.8v5.7c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V5.8L12 3Z" />
    <path d="m8.8 12 2.2 2.2 4.3-4.4" />
  </Base>
);
export const IconChat = (p: P) => (
  <Base {...p}>
    <path d="M4 19.5 5.3 16A8 8 0 1 1 8 18.7L4 19.5Z" />
    <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" strokeWidth={2.4} />
  </Base>
);
export const IconWallet = (p: P) => (
  <Base {...p}>
    <path d="M4 7.5V17a2 2 0 0 0 2 2h13a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1H6a2 2 0 0 1-2-2 2 2 0 0 1 2-2h11" />
    <circle cx="16" cy="13.5" r="1" fill="currentColor" stroke="none" />
  </Base>
);
export const IconMountain = (p: P) => (
  <Base {...p}>
    <path d="m2.5 19.5 6.5-11 4 6.5 2.5-3.5 6 8H2.5Z" />
    <circle cx="17" cy="6" r="1.8" />
  </Base>
);
export const IconWave = (p: P) => (
  <Base {...p}>
    <path d="M2.5 9c2.4 0 2.4-2 4.75-2S9.6 9 12 9s2.4-2 4.75-2S19.1 9 21.5 9M2.5 14c2.4 0 2.4-2 4.75-2S9.6 14 12 14s2.4-2 4.75-2 2.35 2 4.75 2M2.5 19c2.4 0 2.4-2 4.75-2S9.6 19 12 19s2.4-2 4.75-2 2.35 2 4.75 2" />
  </Base>
);
export const IconStar = ({ size = 18, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...p}>
    <path
      fill="currentColor"
      d="m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8L12 2.8Z"
    />
  </svg>
);
export const IconQuote = ({ size = 28, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...p}>
    <path
      fill="currentColor"
      d="M4 11.5C4 8 6 5.6 9.6 5l.6 1.6C8.1 7.3 7.1 8.6 7 10.3h3V17H4v-5.5Zm9.8 0c0-3.5 2-5.9 5.6-6.5l.6 1.6c-2.1.7-3.1 2-3.2 3.7h3V17h-6v-5.5Z"
    />
  </svg>
);
export const IconCheck = (p: P) => (
  <Base strokeWidth={2.2} {...p}>
    <path d="m5.5 12.5 4 4 9-9" />
  </Base>
);
export const IconMinus = (p: P) => (
  <Base strokeWidth={2.2} {...p}>
    <path d="M6 12h12" />
  </Base>
);
export const IconPlus = (p: P) => (
  <Base strokeWidth={2} {...p}>
    <path d="M12 5v14M5 12h14" />
  </Base>
);
export const IconArrowRight = (p: P) => (
  <Base strokeWidth={2} {...p}>
    <path d="M4.5 12h15M13.5 6l6 6-6 6" />
  </Base>
);
export const IconChevron = (p: P) => (
  <Base strokeWidth={2} {...p}>
    <path d="m9 6 6 6-6 6" />
  </Base>
);
export const IconTicket = (p: P) => (
  <Base {...p}>
    <path d="M3.5 8.5V6.5a1 1 0 0 1 1-1h15a1 1 0 0 1 1 1v2a2.5 2.5 0 0 0 0 5v2a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1v-2a2.5 2.5 0 0 0 0-5Z" />
    <path d="M9 5.5v11" strokeDasharray="1.5 2" />
  </Base>
);
export const IconBag = (p: P) => (
  <Base {...p}>
    <rect x="3.5" y="7" width="17" height="13" rx="2" />
    <path d="M8.5 7V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2V7" />
  </Base>
);
export const IconInfo = (p: P) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5.5M12 7.8h.01" strokeWidth={2} />
  </Base>
);

/* brand glyphs, filled */
export function SocialIcon({ label, size = 18 }: { label: string; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", "aria-hidden": true as const, focusable: false as const };
  switch (label) {
    case "Instagram":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.7}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "Facebook":
      return (
        <svg {...common} fill="currentColor">
          <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21h3Z" />
        </svg>
      );
    case "TikTok":
      return (
        <svg {...common} fill="currentColor">
          <path d="M16.6 3h-3v12.3a2.7 2.7 0 1 1-2.7-2.7c.3 0 .6 0 .8.1V9.6a5.8 5.8 0 1 0 4.9 5.7V9.1a7.3 7.3 0 0 0 4.2 1.3V7.3a4.2 4.2 0 0 1-4.2-4.3Z" />
        </svg>
      );
    case "YouTube":
      return (
        <svg {...common} fill="currentColor">
          <path d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
        </svg>
      );
    default:
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.7}>
          <circle cx="7" cy="13" r="3.2" />
          <circle cx="17" cy="13" r="3.2" />
          <path d="M3.5 8.5h17M7 13h.01M17 13h.01M12 8.5 10 6h4l-2 2.5Z" />
        </svg>
      );
  }
}
