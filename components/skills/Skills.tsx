import { skills } from "@/data/skills";
import { SectionHead } from "@/components/ui/SectionHead";

function Row({ reverse = false }: { reverse?: boolean }) {
  const list = [...skills, ...skills];
  return (
    <div className="marquee-wrap overflow-hidden border-y border-line py-7">
      <div className={`marquee ${reverse ? "marquee-rev" : ""}`} aria-hidden={reverse}>
        {list.map((t, i) => (
          <div
            key={t + i}
            className="mr-3.5 flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-line px-6 py-3 text-[14.5px] text-dim transition-colors hover:border-accent hover:text-ink"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {t}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <SectionHead index="04" label="Technology Stack" title="Tools I Build With" />
        <p className="sr-only">{skills.join(", ")}</p>
      </div>
      <Row />
      <div className="-mt-px">
        <Row reverse />
      </div>
    </section>
  );
}
