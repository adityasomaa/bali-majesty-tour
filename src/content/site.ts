/**
 * Business facts, as published on balimajestytour.com (footer + top bar).
 * The /contact page of the current site still shows theme demo details and a
 * few pages carry older numbers; these are the ones the header, footer and
 * WhatsApp button use, so they are the canonical set.
 */
export const business = {
  name: "Bali Majesty Tour",
  legalName: "PT Bali Majesty Tour",
  license: "AHU-02673.AH.01.30.Tahun 2023",
  tagline: "Discover your perfect holiday in Bali",
  phone: "+62 819-1628-9844",
  phoneHref: "tel:+6281916289844",
  whatsapp: "6281916289844",
  email: "hello@balimajestytour.com",
  address: {
    street: "Jl. Ekowisata Pedungan Hijau Gg. Subak Kerdung 1 No. 9",
    area: "Pedungan, Denpasar",
    region: "Bali, Indonesia",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Jl.+Ekowisata+Pedungan+Hijau+Gg.+Subak+Kerdung+1+No.+9+Pedungan+Denpasar",
  hours: "Every day, 24/7 by WhatsApp",
  payment: ["Cash on arrival (IDR or USD)", "Bank transfer", "PayPal", "Credit card link (+2.5%)"],
  social: [
    { label: "Instagram", href: "https://www.instagram.com/balimajestytour/" },
    { label: "Facebook", href: "https://www.facebook.com/balimajestytour" },
    { label: "TikTok", href: "https://www.tiktok.com/@balimajestytour" },
    { label: "YouTube", href: "https://www.youtube.com/@balimajestytour7793" },
    { label: "TripAdvisor", href: "https://www.tripadvisor.com/Attraction_Review-g297694-d15082627" },
  ],
} as const;

export function whatsappLink(text?: string): string {
  const base = `https://wa.me/${business.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
