import { philosophy } from "@/data/philosophy";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";

export function Philosophy() {
  return (
    <section id="teaching" className="section">
      <div className="wrap">
        <SectionHead index="05" label="How I Teach" title="How I Teach" />
        <div className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {philosophy.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className="border-b border-line py-7 pr-6 lg:border-r lg:last:border-r-0 lg:[&:not(:first-child)]:pl-6">
              <p className="mb-5 font-display text-[13px] text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mb-3 font-display text-[23px] font-semibold leading-tight">{p.title}</h3>
              <p className="text-[14.5px] leading-[1.65] text-dim">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
