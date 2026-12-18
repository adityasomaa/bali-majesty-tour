/**
 * The page set every preview has — the same pages as the current site, in
 * English, grouped the way its menu groups them. Paths are relative to the
 * preview root; pass them through `useHref()` (or prefix with the base).
 */
export const mainNav = [
  { label: "Tours", path: "/tours" },
  { label: "Nusa Penida", path: "/tours/category/nusa-penida" },
  { label: "Car Hire", path: "/car-hire" },
  { label: "Destinations", path: "/destinations" },
  { label: "About", path: "/about" },
  { label: "Blog", path: "/blog" },
] as const;

export const contactNav = { label: "Contact", path: "/contact" } as const;

export const footerNav = {
  tours: [
    { label: "Bali Tour Packages", path: "/tours/category/bali-tour-packages" },
    { label: "Multi-Day Tours", path: "/tours/category/multi-day" },
    { label: "Honeymoon Packages", path: "/tours/category/honeymoon" },
    { label: "Day Tours", path: "/tours/category/day-tours" },
    { label: "Activities", path: "/tours/category/activities" },
    { label: "ATV Rides", path: "/tours/category/atv" },
    { label: "Nusa Penida", path: "/tours/category/nusa-penida" },
  ],
  company: [
    { label: "About us", path: "/about" },
    { label: "Destinations", path: "/destinations" },
    { label: "Car Hire", path: "/car-hire" },
    { label: "Blog", path: "/blog" },
    { label: "Contact", path: "/contact" },
  ],
  legal: [
    { label: "Terms & Conditions", path: "/terms" },
    { label: "Privacy Policy", path: "/privacy" },
  ],
} as const;
