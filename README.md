# Datawise.id â€” Company Profile Website

Website company profile Datawise.id (Next.js App Router, TypeScript, Tailwind CSS, Lucide React, Recharts, Framer Motion).
Semua konten bersumber dari PDF Company Profile. Seluruh angka pada dashboard adalah **data sintetis untuk ilustrasi**, bukan data klien.

## Instalasi

```bash
npm install
```

## Pengembangan

```bash
npm run dev      # http://localhost:3000
npm run lint     # pengecekan TypeScript (tsc --noEmit)
```

## Build produksi

```bash
npm run build
npm run start
```

## Mengubah kontak & identitas

Edit satu file: `src/config/site.ts`.

- `contact.whatsappNumber` â€” format internasional tanpa `+`/spasi, mis. `62812xxxxxxx`. Tombol WhatsApp aktif otomatis dengan pesan:
  "Hello Datawise.id, I would like to discuss my business data analytics needs."
- `contact.email` dan `contact.instagram` (tanpa `@`).
- Nilai yang dikosongkan tampil sebagai "Belum dikonfigurasi" dan tidak menghasilkan tautan.
- URL situs (untuk metadata Open Graph): set env `NEXT_PUBLIC_SITE_URL` (default `https://datawise.id`).

## Struktur proyek

```
public/assets/      logo.png (logo resmi, hanya di-crop), og.png
src/app/            layout.tsx (SEO/metadata), page.tsx, globals.css, icon.png (favicon)
src/config/site.ts  identitas & kontak
src/data/           content.ts (teks/ikon), demo.ts (data sintetis)
src/components/ui/  primitif UI (Container, Button, Reveal, dll.)
src/components/charts/  Charts.tsx (Recharts) & Dashboards.tsx
src/sections/       Navbar, Hero, About, Challenges, Services, Solutions, Work, Process, Tools, Why, Contact, Footer
```

## Deploy ke Vercel (via GitHub)

1. `git init && git add . && git commit -m "Datawise.id website"` lalu push ke repository GitHub.
2. Di vercel.com pilih **Add New â†’ Project**, impor repository tersebut.
3. Framework terdeteksi otomatis sebagai Next.js; biarkan pengaturan build default.
4. (Opsional) tambahkan Environment Variable `NEXT_PUBLIC_SITE_URL` berisi domain final.
5. Klik **Deploy**. Hubungkan domain kustom di **Settings â†’ Domains**.
