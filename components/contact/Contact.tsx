import { Reveal } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";
import { linkedin } from "@/data/social";

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="wrap">
        <Reveal>
          <h2 className="max-w-[900px] font-display text-[clamp(38px,6.6vw,84px)] font-bold leading-[1.02] tracking-[-0.02em]">
            {"Let's Build Something "}
            <span className="text-accent">Meaningful.</span>
          </h2>
          <p className="mt-6 max-w-[540px] text-[17px] text-dim">
            Whether it&apos;s technology, learning, mentorship or a new idea — let&apos;s start the conversation.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Magnetic><a href={linkedin.href} className="btn btn-primary">{"Let's Connect"}</a></Magnetic>
            <Magnetic><a href={linkedin.href} className="btn btn-outline">View LinkedIn</a></Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
