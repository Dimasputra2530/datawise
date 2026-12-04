import { Container, SectionHeading } from "@/components/ui/primitives";
import { whyItems } from "@/data/content";

export function Why() {
  return (
    <section id="why" className="bg-soft py-14 sm:py-20">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.6fr] lg:gap-14">
        <div className="flex flex-col justify-between rounded-2xl bg-navy p-8 text-white sm:p-10">
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl">Why Datawise.id</h2>
          <p className="mt-5 text-base leading-relaxed text-white/80">
            Kami tidak menjanjikan hasil instan. Kami berkomitmen pada proses yang jelas, analisis yang jujur terhadap data, dan rekomendasi yang realistis.
          </p>
          <p className="mt-10 border-t border-white/20 pt-6 text-lg font-semibold leading-snug">Mulai dari pertanyaan bisnis, bukan dari alat.</p>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 sm:auto-rows-fr">
          {whyItems.map((w) => (
            <li key={w.title} className="rounded-xl bg-white p-6">
              <div className="flex items-center gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy text-white"><w.icon size={20} aria-hidden /></span>
                <h3 className="text-base font-bold leading-snug text-navy">{w.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{w.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
