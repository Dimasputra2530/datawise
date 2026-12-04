/**
 * Satu-satunya file yang perlu diubah untuk identitas & kontak.
 * Kosongkan nilai (string kosong) bila belum tersedia — website akan
 * menampilkan status "belum dikonfigurasi" dan tidak membuat tautan palsu.
 */
export const siteConfig = {
  name: "Datawise.id",
  tagline: "Turning Business Data Into Better Decisions.",
  title: "Datawise.id | Data Analytics & Business Intelligence Solutions",
  description:
    "Datawise.id provides Data Analytics and Business Intelligence solutions for F&B, hospitality, and growing businesses.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://datawise.id",
  logo: "/assets/logo.png",
  contact: {
    /** Format internasional tanpa + atau spasi, contoh: "628xxxxxxxxxx" */
    whatsappNumber: "",
    whatsappMessage: "Hello Datawise.id, I would like to discuss my business data analytics needs.",
    email: "dimasputranugroho25@gmail.com",
    /** Tanpa @, contoh: "namaakun" */
    instagram: "datwise.id",
  },
  copyrightYear: 2026,
};

export const whatsappHref = () => {
  const n = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(siteConfig.contact.whatsappMessage)}` : null;
};
export const emailHref = () => (siteConfig.contact.email ? `mailto:${siteConfig.contact.email}` : null);
export const instagramHref = () =>
  siteConfig.contact.instagram ? `https://instagram.com/${siteConfig.contact.instagram.replace(/^@/, "")}` : null;
