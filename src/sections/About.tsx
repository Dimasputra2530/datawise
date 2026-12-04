import { Container, Reveal, SectionHeading } from "@/components/ui/primitives";
import { focusAreas } from "@/data/content";

export function About() {
  return (
    <section id="about" className="bg-white py-14 sm:py-20">
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading title="Making Business Data More Meaningful." />
          <div className="mt-6 max-w-xl space-y-4 text-base leading-relaxed text-ink">
            <p className="text-lg font-semibold text-navy">Datawise.id membantu pemilik bisnis melihat apa yang sebenarnya terjadi di balik angka.</p>
            <p>Kami mengolah data operasional seperti penjualan, stok, reservasi, dan okupansi menjadi informasi yang lebih mudah dibaca dan digunakan untuk mengambil keputusan.</p>
            <p>Kami bekerja dari pertanyaan bisnis terlebih dahulu, lalu memilih analisis dan alat yang sesuai dengan data dan skala usaha Anda.</p>
          </div>
          <p className="mt-6 inline-block rounded-lg bg-soft px-4 py-2 text-sm font-semibold text-navy">Fokus: F&amp;B, hospitality, dan UMKM</p>
        </div>
        <ul className="space-y-4">
          {focusAreas.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <li className="flex items-start gap-5 rounded-xl bg-soft p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-navy text-white"><f.icon size={22} aria-hidden /></span>
                <div>
                  <h3 className="text-lg font-bold text-navy">{f.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{f.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
