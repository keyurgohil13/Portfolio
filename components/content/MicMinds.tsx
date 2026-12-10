import Image from "next/image";
import { micMinds } from "@/data/micminds";
import { Reveal } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";

export function MicMinds() {
  return (
    <section id="mic-minds" className="relative z-[2] overflow-hidden bg-accent py-16 text-black md:py-20">
      <div className="wrap grid items-end gap-12 md:grid-cols-[1.2fr_0.8fr]">
        <Reveal>
          <p className="mb-5 text-[13px] font-semibold opacity-60">A Content Concept</p>
          <h2 className="font-display text-[clamp(40px,7vw,88px)] font-bold leading-none tracking-[-0.02em]">{micMinds.title}</h2>
          <p className="mt-4 font-display text-[clamp(18px,2vw,24px)] text-black/70">{micMinds.subtitle}</p>
          <span className="mt-7 inline-block rounded-full bg-black px-4 py-2 text-xs font-bold tracking-[0.06em] text-accent">
            {micMinds.status.toUpperCase()}
          </span>
          <div className="mt-8">
            <Magnetic>
              <a href={micMinds.href} className="inline-block bg-black px-7 py-4 text-sm font-semibold text-accent transition-transform hover:-translate-y-0.5">
                {micMinds.cta}
              </a>
            </Magnetic>
          </div>
        </Reveal>
        <Reveal className="flex justify-end">
          <Image src="/logo/logo-mark.png" alt="" width={140} height={140} className="h-[140px] w-[140px] object-contain opacity-85 brightness-0" />
        </Reveal>
      </div>
    </section>
  );
}
