import type { ReactNode } from "react";
import { TLink } from "@/components/shared/Transition";
import { clsx } from "@/lib/clsx";
import { Rise, Words } from "./motion";

export const BASE = "/preview-2";
export const href = (path: string) => (path === "/" ? BASE : `${BASE}${path}`);

/* ------------------------------------------------------------------ icons */

type IconName =
  | "arrow"
  | "down"
  | "check"
  | "clock"
  | "pin"
  | "users"
  | "star"
  | "calendar"
  | "shield"
  | "car"
  | "camera"
  | "mountain"
  | "sun"
  | "phone"
  | "mail"
  | "chat"
  | "play"
  | "close"
  | "globe"
  | "wallet"
  | "route"
  | "info"
  | "leaf";

const paths: Record<IconName, ReactNode> = {
  arrow: <path d="M7 17 17 7M8 7h9v9" />,
  down: <path d="M12 5v14M6 13l6 6 6-6" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8.5" r="3.2" />
      <path d="M3.5 19c.6-3 2.8-4.6 5.5-4.6s4.9 1.6 5.5 4.6M15.5 5.6a3.2 3.2 0 0 1 0 6M17.5 14.6c1.6.6 2.7 2 3 4.4" />
    </>
  ),
  star: <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9L12 3.5Z" fill="currentColor" stroke="none" />,
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.5 5 6v5.5c0 4.3 3 7.6 7 9 4-1.4 7-4.7 7-9V6l-7-2.5Z" />
      <path d="m9 12 2.2 2.2L15.5 10" />
    </>
  ),
  car: (
    <>
      <path d="M4 16.5V12l2-5h12l2 5v4.5M4 16.5h16M4 16.5V19h3v-2.5M20 16.5V19h-3v-2.5M4 12h16" />
      <circle cx="7.5" cy="14" r=".6" />
      <circle cx="16.5" cy="14" r=".6" />
    </>
  ),
  camera: (
    <>
      <path d="M4 8.5h3l1.6-2.5h6.8L17 8.5h3v10H4v-10Z" />
      <circle cx="12" cy="13" r="3.3" />
    </>
  ),
  mountain: <path d="M3 19 9.5 8l4 6.5 2-3L21 19H3ZM8 11.5l1.5 1.5 1.5-1.5" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
    </>
  ),
  phone: <path d="M5 4.5h3.5l1.5 4-2.2 1.4a11 11 0 0 0 6.3 6.3L15.5 14l4 1.5V19a1.5 1.5 0 0 1-1.5 1.5A15.5 15.5 0 0 1 3.5 6 1.5 1.5 0 0 1 5 4.5Z" />,
  mail: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  chat: <path d="M4.5 19.5 6 15.6A7.5 7.5 0 1 1 9 18.6l-4.5.9Z" />,
  play: <path d="M8 5.5v13l10.5-6.5L8 5.5Z" fill="currentColor" stroke="none" />,
  close: <path d="M5 5l14 14M19 5 5 19" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17M12 3.5c-2.5 2.6-2.5 14.4 0 17" />
    </>
  ),
  wallet: (
    <>
      <path d="M4 7.5h14.5a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 18V7.5Zm0 0 11-3V7.5" />
      <circle cx="16" cy="13.5" r="1" />
    </>
  ),
  route: (
    <>
      <circle cx="6" cy="18" r="2" />
      <circle cx="18" cy="6" r="2" />
      <path d="M8 18h7.5a3 3 0 0 0 0-6h-7a3 3 0 0 1 0-6H16" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5M12 8v.01" />
    </>
  ),
  leaf: <path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14Zm0 0 7-7" />,
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={clsx("shrink-0", className ?? "size-4")}
    >
      {paths[name]}
    </svg>
  );
}

export type { IconName };

/* ---------------------------------------------------------------- atoms */

export function Eyebrow({ children, grey = false, className }: { children: ReactNode; grey?: boolean; className?: string }) {
  return (
    <Rise
      as="p"
      y={12}
      className={clsx(
        "inline-flex h-[34px] items-center gap-2 whitespace-nowrap rounded-full px-4 text-[14px] leading-[18px] tracking-[-0.03em] text-[#121212]",
        grey ? "bg-[#f0f0f0]" : "bg-[#fafafa]",
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-gold" />
      {children}
    </Rise>
  );
}

function Roll({ children }: { children: string }) {
  return (
    <span className="p2-roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

/** The pill + separate arrow circle. `arrow="desktop"` drops the circle on phones. */
export function Btn({
  to,
  children,
  arrow = true,
  external = false,
  className,
}: {
  to: string;
  children: string;
  arrow?: boolean | "desktop";
  external?: boolean;
  className?: string;
}) {
  const inner = (
    <>
      <span className="p2-btn__pill">
        <Roll>{children}</Roll>
      </span>
      {arrow && (
        <span className="p2-btn__arrow" data-desktop={arrow === "desktop" || undefined} aria-hidden="true">
          <Icon name="arrow" />
        </span>
      )}
    </>
  );
  if (external)
    return (
      <a href={to} target="_blank" rel="noopener" className={clsx("p2-btn", className)}>
        {inner}
      </a>
    );
  return (
    <TLink href={to} className={clsx("p2-btn", className)}>
      {inner}
    </TLink>
  );
}

/** Same look, as a real <button>. */
export function BtnButton({
  children,
  onClick,
  type = "button",
  className,
}: {
  children: string;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
}) {
  return (
    <button type={type} onClick={onClick} className={clsx("p2-btn cursor-pointer", className)}>
      <span className="p2-btn__pill">
        <Roll>{children}</Roll>
      </span>
      <span className="p2-btn__arrow" aria-hidden="true">
        <Icon name="arrow" />
      </span>
    </button>
  );
}

export function DotArrow({ className }: { className?: string }) {
  return (
    <span className={clsx("p2-dot-arrow", className)} aria-hidden="true">
      <Icon name="arrow" />
    </span>
  );
}

/* ----------------------------------------------------------- heading blocks */

/**
 * The "split heading": eyebrow on its own line, heading indented 64px, and a
 * short para or a button bottom-right on the same row.
 */
export function SplitHeading({
  eyebrow,
  title,
  tail,
  as = "h2",
  side,
  className,
  long,
  id,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  tail?: string;
  as?: "h1" | "h2";
  side?: ReactNode;
  className?: string;
  long?: boolean;
}) {
  return (
    <div className={className}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <div
        className={clsx(
          "flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10",
          eyebrow && "mt-6",
        )}
      >
        <Words
          as={as}
          id={id}
          text={title}
          tail={tail}
          data-long={long || undefined}
          className={clsx(as === "h1" ? "p2-h1" : "p2-h2", "max-w-[760px] md:pl-16")}
        />
        {side && <div className="shrink-0 md:max-w-[340px] md:pb-1 md:text-right">{side}</div>}
      </div>
    </div>
  );
}

export function SidePara({ children }: { children: ReactNode }) {
  return (
    <Rise as="p" delay={150} className="p2-lead p2-ink2 md:ml-auto md:max-w-[335px]">
      {children}
    </Rise>
  );
}

/** "Offset statement": eyebrow on the left, a two-tone H3 pushed right. */
export function Statement({
  eyebrow,
  text,
  tail,
  offset = "half",
  as = "h2",
  className,
  id,
}: {
  id?: string;
  eyebrow: string;
  text: string;
  tail?: string;
  offset?: "half" | "near";
  as?: "h2" | "h3";
  className?: string;
}) {
  return (
    <div className={clsx("flex flex-col gap-6 md:flex-row md:justify-between md:gap-10", className)}>
      <Eyebrow className="self-start">{eyebrow}</Eyebrow>
      <Words
        as={as}
        id={id}
        text={text}
        tail={tail}
        className={clsx("p2-h3 md:max-w-[830px]", offset === "half" ? "md:w-[60%]" : "md:w-[78%] lg:w-[860px] lg:max-w-none md:mr-auto md:ml-[100px]")}
      />
    </div>
  );
}

export function Divider({ className }: { className?: string }) {
  return <hr className={clsx("border-0 border-t border-[#ebebeb]", className)} />;
}
