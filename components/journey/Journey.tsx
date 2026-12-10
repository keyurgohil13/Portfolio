import { journey } from "@/data/journey";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";

export function Journey() {
  return (
    <section id="journey" className="section">
      <div className="wrap">
        <SectionHead
          index="02"
          label="Journey"
          title="The Journey"
          note="From lab co-ordinator to software developer trainer & mentor — the path so far."
        />
        <ol className="relative before:absolute before:bottom-2 before:left-5 before:top-2 before:w-px before:bg-line">
          {journey.map((item, i) => (
            <li key={item.role + item.year} className="relative pb-9 last:pb-0">
              <Reveal className="grid grid-cols-[40px_1fr] gap-6">
                <span
                  className={`relative z-[2] flex h-10 w-10 items-center justify-center rounded-full border bg-bg text-[11px] ${
                    i === journey.length - 1 ? "border-accent text-accent" : "border-line text-dim"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="mb-1.5 font-display text-[13px] tracking-[0.03em] text-accent">{item.year}</p>
                  <h3 className="mb-2 font-display text-[22px] font-semibold">{item.role}</h3>
                  <p className="max-w-[520px] text-[15px] leading-[1.7] text-dim">{item.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
