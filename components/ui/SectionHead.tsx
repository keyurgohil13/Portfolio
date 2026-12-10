import { Reveal } from "./Reveal";

export function SectionHead({
  index,
  label,
  title,
  note,
}: {
  index: string;
  label: string;
  title: string;
  note?: string;
}) {
  return (
    <div className="mb-9 flex flex-wrap items-end justify-between gap-8">
      <div>
        <div className="eyebrow">
          <span className="font-medium text-dim">{index}</span> {label}
        </div>
        <Reveal>
          <h2 className="headline">{title}</h2>
        </Reveal>
      </div>
      {note && <p className="max-w-[340px] text-[15px] leading-relaxed text-dim">{note}</p>}
    </div>
  );
}
