import { ArrowUpRight } from "lucide-react";
import { social } from "@/data/social";
import { contentCategories } from "@/data/philosophy";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";

export function Beyond() {
  return (
    <section id="content" className="section">
      <div className="wrap">
        <SectionHead index="08" label="Content" title="Beyond the Classroom." />
        <div className="grid gap-10 md:grid-cols-2 md:gap-[70px]">
          <Reveal>
            <p className="max-w-[460px] text-[15px] leading-[1.75] text-dim">
              Outside the classroom, I share thoughts on technology, development and mentorship — the things I wish someone had
              told me earlier.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {contentCategories.map((c) => (
                <span key={c} className="chip !px-4 !py-[9px] !text-[13px]">{c}</span>
              ))}
            </div>
          </Reveal>
          <Reveal>
            <ul>
              {social.map((s) => (
                <li key={s.name} className="border-b border-line">
                  <a href={s.href} className="group flex items-center justify-between py-5 transition-[padding] duration-300 hover:pl-2.5">
                    <span className="font-display text-[19px] font-semibold transition-colors group-hover:text-accent">{s.name}</span>
                    <span className="flex items-center gap-2 text-[13px] text-dim">
                      {s.handle}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
