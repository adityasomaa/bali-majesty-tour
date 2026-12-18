/** Small brand glyphs for the social circles (simple outlines, 18px). */
export function Social({ name }: { name: string }) {
  const p = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  switch (name) {
    case "Instagram":
      return (
        <svg {...p}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r=".6" fill="currentColor" />
        </svg>
      );
    case "Facebook":
      return (
        <svg {...p}>
          <path d="M14.5 8H16V4.8h-2.2c-2.5 0-3.8 1.5-3.8 4V11H8v3h2v6.5h3.2V14h2.4l.4-3h-2.8V9.2c0-.8.4-1.2 1.3-1.2Z" />
        </svg>
      );
    case "TikTok":
      return (
        <svg {...p}>
          <path d="M14 4v10.5a3.5 3.5 0 1 1-3-3.46M14 4c.4 2.6 2.2 4.2 5 4.4" />
        </svg>
      );
    case "YouTube":
      return (
        <svg {...p}>
          <rect x="3" y="6" width="18" height="12" rx="4" />
          <path d="m10.5 9.5 4 2.5-4 2.5v-5Z" fill="currentColor" />
        </svg>
      );
    default:
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="8" />
        </svg>
      );
  }
}
