import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";

const tags = ["Full Stack Development", "Technical Training", "Mentorship", "Project-Based Learning", "Career Development"];

export function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <SectionHead index="01" label="About" title="More Than Just Code." />
        <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-[70px]">
          <Reveal className="relative border border-line bg-gradient-to-br from-accent/[0.04] to-transparent p-8">
            <p className="font-display text-[clamp(24px,2.6vw,32px)] leading-[1.35]">
              Teaching is not repeating information — it&apos;s building the <span className="text-accent">confidence</span> to
              solve problems no one has shown you yet.
            </p>
            <p className="mt-7 text-[13px] text-dim">— Keyur Gohil</p>
          </Reveal>
          <Reveal className="space-y-5 text-[16px] leading-[1.85] text-dim">
            <p>
              I work at the intersection of <strong className="text-ink">technology and teaching</strong>. My day-to-day is
              spent helping aspiring developers move from copying syntax to actually understanding how software is built —
              one project at a time.
            </p>
            <p>
              My focus is <strong className="text-ink">full stack development</strong>: HTML, CSS, JavaScript, React and
              Node.js, taught the way it&apos;s used on the job — through practical, project-based learning rather than
              passive lectures.
            </p>
            <p>
              Beyond the classroom, I care about <strong className="text-ink">mentorship</strong> — helping students think
              through career decisions, real-world projects, and the habits that make a developer employable.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-3">
              {tags.map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
