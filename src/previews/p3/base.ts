/** Client-safe constants (no content imports, so client components stay light). */
export const BASE = "/preview-3";
export const href = (path: string) => (path === "/" ? BASE : `${BASE}${path}`);

/** Photos used for the big full-bleed surfaces (all landscape). */
export const PHOTO = {
  hero: "https://balimajestytour.com/wp-content/uploads/2019/05/pura-ulun-danu-bratan-temple-hindu-temple-sunset-lake-bali.jpg",
  footer: "https://balimajestytour.com/wp-content/uploads/2019/04/D869_81_151_1200.jpg",
  cta: "https://balimajestytour.com/wp-content/uploads/2019/01/Kelingking-Secret-Point-at-Penida-Island-1.jpg",
  couple: "https://balimajestytour.com/wp-content/uploads/2020/12/Romantic-Getaway-to-Bali_-5-days-in-Paradise-JustWravel-1683633336-scaled.jpg",
  penida: "https://balimajestytour.com/wp-content/uploads/2022/04/99bde200-fe7f-46b9-bcb7-071aeacb95c7.jpg",
  stairs: "https://balimajestytour.com/wp-content/uploads/2023/10/diamond-beach-stairs-nusa-penida.jpg",
  tanahLot: "https://balimajestytour.com/wp-content/uploads/2019/04/tanahlot1.jpg",
  lempuyang: "https://balimajestytour.com/wp-content/uploads/2019/04/Lempuyang-Mireia-2-1200x800.jpg",
  batur: "https://balimajestytour.com/wp-content/uploads/2019/04/amanecer-batur.jpg",
  waterfall:
    "https://balimajestytour.com/wp-content/uploads/2019/11/Landsekap-air-terjun-Banyumala.-Pada-saat-saat-tertentu-pelangi-akan-muncul-di-dasar-air-terjun-menambah-keindahan..jpg",
  cars: "https://balimajestytour.com/wp-content/uploads/2024/07/all-car.jpg",
} as const;

