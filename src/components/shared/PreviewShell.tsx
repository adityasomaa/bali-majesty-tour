import type { ReactNode } from "react";
import { TransitionProvider } from "@/components/shared/Transition";
import { IntroLoader } from "@/components/shared/IntroLoader";
import { CookieBanner } from "@/components/shared/CookieBanner";
import { PreviewBaseProvider } from "@/components/shared/PreviewBase";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

/**
 * What every preview layout wraps itself in: its palette and fonts
 * (`data-theme` + the font variable classes), the two loaders, the cookie
 * banner and the WhatsApp button. Header and footer are the preview's own.
 *
 * `data-theme` is also where portals (the calendar) mount, so they inherit
 * the preview's tokens and fonts.
 */
export function PreviewShell({
  theme,
  base,
  className,
  children,
}: {
  theme: "p1" | "p2" | "p3";
  base: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div data-theme={theme} className={className}>
      <PreviewBaseProvider base={base}>
        <TransitionProvider>
          <IntroLoader />
          {children}
          <WhatsAppButton />
          <CookieBanner />
        </TransitionProvider>
      </PreviewBaseProvider>
    </div>
  );
}
