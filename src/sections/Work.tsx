"use client";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { CoffeeCaseDashboard, HotelCaseDashboard } from "@/components/charts/Dashboards";

const projects = [
  {
    id: "fnb", tab: "F&B Business Intelligence", title: "Sample Project: F&B Business Intelligence",
    overviewTitle: "Business overview",
    overview: "Sebuah coffee shop fiktif punya data kasir bulanan, tetapi belum tahu menu mana yang paling berkontribusi, kapan jam tersibuk, dan bagaimana tren omzetnya.",
    dataTitle: "Data sources",
    data: ["Ekspor transaksi kasir (POS)", "Daftar menu dan harga", "Periode 6 bulan (Mei–Okt 2026)"],
    steps: ["Gabungkan dan bersihkan data", "Hitung KPI, tren, dan kontribusi menu", "Analisis pola jam transaksi", "Susun dashboard dan insight"],
    insights: [
      ["Es Kopi Susu Aren menyumbang 24% omzet, kontribusi terbesar.", "Pastikan stok bahan utamanya aman dan rasa tetap konsisten."],
      ["Sekitar 34% transaksi terjadi pukul 17.00–19.59.", "Sesuaikan jadwal staf dan persiapan produk pada jam tersebut."],
      ["Pukul 14.00–16.00 relatif sepi (6–9 transaksi per jam).", "Uji promo atau paket khusus di jam sepi, lalu ukur hasilnya."],
    ],
    Dash: CoffeeCaseDashboard,
  },
  {
    id: "hotel", tab: "Hotel Performance Analytics", title: "Sample Project: Hotel Performance Analytics",
    overviewTitle: "Business overview",
    overview: "Sebuah hotel fiktif (40 kamar, 3 tipe) mencatat reservasi, tetapi belum melihat pola okupansi, tipe kamar yang paling berkontribusi, dan periode yang perlu perhatian.",
    dataTitle: "Reservation data",
    data: ["Data reservasi (check-in/out, tipe, tarif)", "Jumlah kamar tersedia per tipe", "Periode 6 bulan (Mei–Okt 2026)"],
    steps: ["Gabungkan dan bersihkan data reservasi", "Hitung okupansi, ADR, dan RevPAR", "Bandingkan periode, hari, dan tipe kamar", "Susun dashboard dan insight"],
    insights: [
      ["Okupansi Jum–Sab mencapai 80–90%, Sen–Kam hanya 54–62%.", "Pertimbangkan paket weekday atau kerja sama korporat."],
      ["Suite okupansi 51%, namun menyumbang 23% pendapatan kamar.", "Evaluasi promosi dan penawaran upgrade untuk tipe Suite."],
      ["Okupansi puncak 74% (Jul), turun ke 61% (Sep), lalu 67% (Okt).", "Siapkan rencana tarif dan promosi sesuai pola musiman."],
    ],
    Dash: HotelCaseDashboard,
  },
] as const;

export function Work() {
  const [active, setActive] = useState<string>("fnb");
  const p = projects.find((x) => x.id === active) ?? projects[0];
  const Dash = p.Dash;

  return (
    <section id="work" className="bg-white py-14 sm:py-20">
      <Container>
        <SectionHeading title="Our Work" intro="Dua studi kasus ilustratif untuk menunjukkan cara kami bekerja, dari data mentah hingga rekomendasi." />
        <p className="mt-5 max-w-3xl rounded-lg border-l-4 border-brand bg-brand-light px-4 py-3 text-sm leading-relaxed text-navy">
          Kedua proyek di bawah ini adalah <strong>illustrative case studies</strong> dengan data sintetis.
        </p>

        <div role="tablist" aria-label="Pilih studi kasus" className="mt-10 flex flex-col gap-2 sm:flex-row">
          {projects.map((x) => (
            <button key={x.id} role="tab" type="button" id={`tab-${x.id}`} aria-selected={active === x.id} aria-controls={`panel-${x.id}`}
              onClick={() => setActive(x.id)}
              className={`rounded-lg border px-5 py-3 text-left text-sm font-semibold transition-colors ${active === x.id ? "border-navy bg-navy text-white" : "border-line bg-white text-navy hover:border-navy"}`}>
              Project {x.id === "fnb" ? 1 : 2}: {x.tab}
            </button>
          ))}
        </div>

        <div role="tabpanel" id={`panel-${p.id}`} aria-labelledby={`tab-${p.id}`} className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-2xl font-bold text-navy">{p.title}</h3>
            <span className="rounded-full bg-navy px-3 py-1 text-[11px] font-semibold text-white">Illustrative Case Study — Synthetic Data</span>
          </div>
          <div className="mt-8 grid gap-10 lg:grid-cols-[0.8fr_1.5fr]">
            <div className="space-y-7 text-sm">
              <div><h4 className="font-bold text-brand">{p.overviewTitle}</h4><p className="mt-2 leading-relaxed text-ink">{p.overview}</p></div>
              <div>
                <h4 className="font-bold text-brand">{p.dataTitle}</h4>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-ink">{p.data.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
              <div>
                <h4 className="font-bold text-brand">Analysis process</h4>
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-ink">{p.steps.map((t) => <li key={t}>{t}</li>)}</ol>
              </div>
            </div>
            <div className="min-w-0"><Dash /></div>
          </div>

          <div className="mt-10 rounded-2xl bg-soft p-5 sm:p-7">
            <div className="hidden grid-cols-[1fr_auto_1fr] gap-4 pb-3 text-sm font-bold text-brand md:grid">
              <span>Key insights</span><span aria-hidden className="w-5" /><span>Business recommendations (contoh)</span>
            </div>
            <ol className="space-y-3">
              {p.insights.map(([i, r], n) => (
                <li key={n} className="grid items-center gap-2 rounded-lg bg-white p-4 md:grid-cols-[1fr_auto_1fr] md:gap-4">
                  <p className="flex gap-3 text-sm text-ink"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-navy text-xs font-bold text-white">{n + 1}</span>{i}</p>
                  <ArrowRight size={18} className="hidden text-brand md:block" aria-hidden />
                  <p className="text-sm font-semibold text-navy"><span className="mb-1 block text-xs font-bold text-brand md:hidden">Rekomendasi</span>{r}</p>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-xs italic text-muted">Rekomendasi bersifat ilustratif dan perlu disesuaikan dengan kondisi nyata bisnis.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
