import { Check } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { FnbDashboard, HotelDashboard } from "@/components/charts/Dashboards";
import { fnbSolutions, hospitalitySolutions } from "@/data/content";

function Block({ title, intro, items, children }: { title: string; intro: string; items: string[]; children: React.ReactNode }) {
  return (
    <div>
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <h3 className="text-2xl font-bold text-navy">{title}</h3>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">{intro}</p>
        </div>
        <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {items.map((t) => (
            <li key={t} className="flex items-center gap-3 text-sm font-medium text-ink">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-white"><Check size={14} aria-hidden /></span>{t}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-8 min-w-0">{children}</div>
    </div>
  );
}

export function Solutions() {
  return (
    <section id="solutions" className="bg-soft py-14 sm:py-20">
      <Container>
        <SectionHeading title="Business Solutions" intro="Mulai dari pertanyaan sederhana yang paling dibutuhkan pemilik usaha, lalu berkembang bila diperlukan." />
        <div className="mt-14 space-y-24">
          <Block title="F&B Solutions" intro="Restoran, coffee shop, dan UMKM F&B dapat memulai dari pertanyaan seperti: menu apa yang paling laris, jam berapa paling ramai, dan cabang mana yang terbaik." items={fnbSolutions}>
            <FnbDashboard />
          </Block>
          <Block title="Hospitality Solutions" intro="Hotel dan penginapan dapat memantau tingkat okupansi, pendapatan kamar, tren reservasi, dan tipe kamar yang paling berkontribusi." items={hospitalitySolutions}>
            <HotelDashboard />
          </Block>
        </div>
      </Container>
    </section>
  );
}
