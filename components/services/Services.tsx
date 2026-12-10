import { services } from "@/data/services";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";

export function Services() {
  return (
    <section id="services" className="section">
      <div className="wrap">
        <SectionHead index="03" label="What I Do" title="What I Do" />
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.08} className="group relative overflow-hidden bg-bg p-8 transition-colors hover:bg-raised">
              <span className="mb-6 block font-display text-[13px] text-dim">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mb-3 font-display text-xl font-semibold transition-colors group-hover:text-accent">{s.title}</h3>
              <p className="text-[14.5px] leading-[1.65] text-dim">{s.text}</p>
              <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-accent transition-all duration-500 group-hover:w-full" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
