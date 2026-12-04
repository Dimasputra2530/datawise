import { Container, SectionHeading } from "@/components/ui/primitives";
import { toolGroups } from "@/data/content";

export function Tools() {
  return (
    <section id="tools" className="bg-white py-14 sm:py-20">
      <Container>
        <SectionHeading title="Tools & Technology" intro="Alat dipilih sesuai kebutuhan dan skala bisnis; tidak semua digunakan di setiap proyek." />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {toolGroups.map((g, gi) => (
            <div key={g.group} className="flex flex-col">
              <h3 className="flex items-center gap-2 rounded-lg bg-navy px-4 min-h-[60px] py-3 text-base font-semibold text-white">
                <span className="text-sky-300">{gi + 1}</span>{g.group}
              </h3>
              <ul className="mt-3 flex flex-1 flex-col gap-3">
                {g.tools.map((t) => (
                  <li key={t.name} className="flex flex-1 items-center gap-4 rounded-xl bg-soft p-5">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-line bg-white text-sm font-bold text-brand" aria-hidden>{t.abbr}</span>
                    <div><p className="text-base font-bold text-navy">{t.name}</p><p className="mt-1 text-sm leading-relaxed text-muted">{t.text}</p></div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-8 rounded-lg border border-line px-5 py-4 text-sm text-ink">
          Daftar ini menunjukkan teknologi yang relevan dengan layanan Datawise.id. Pemilihan alat mengikuti kebutuhan, data yang tersedia, dan skala bisnis Anda.
        </p>
      </Container>
    </section>
  );
}
