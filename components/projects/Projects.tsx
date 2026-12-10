"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { SectionHead } from "@/components/ui/SectionHead";

function LinkButton({ href, label, primary }: { href?: string; label: string; primary?: boolean }) {
  if (!href) {
    return (
      <span className="btn btn-outline cursor-not-allowed opacity-50" title="Add this link in data/projects.ts">
        {label} · soon
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`btn ${primary ? "btn-primary" : "btn-outline"}`}>
      {label}
    </a>
  );
}

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <SectionHead
          index="06"
          label="Projects"
          title="Things I've Built & Taught"
          note="Select a project to see its full stack."
        />
        <ul className="border-t border-line">
          {projects.map((p, i) => (
            <li key={p.id} className="border-b border-line">
              <button
                type="button"
                onClick={() => setActive(p)}
                className="group grid w-full grid-cols-[40px_1fr_30px] items-center gap-6 py-6 text-left transition-[padding] duration-300 hover:pl-3.5 md:grid-cols-[60px_1fr_220px_40px]"
              >
                <span className="font-display text-sm text-dim">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block font-display text-[clamp(20px,2.6vw,30px)] font-semibold transition-colors group-hover:text-accent">
                    {p.name}
                  </span>
                  <span className="mt-1.5 block max-w-[480px] text-sm text-dim">{p.description}</span>
                </span>
                <span className="hidden flex-wrap justify-end gap-1.5 md:flex">
                  {p.stack.slice(0, 4).map((t) => (
                    <span key={t} className="rounded-full border border-line px-2.5 py-1 text-[11px] text-dim">{t}</span>
                  ))}
                  {p.stack.length > 4 && (
                    <span className="rounded-full border border-line px-2.5 py-1 text-[11px] text-dim">+{p.stack.length - 4}</span>
                  )}
                </span>
                <ArrowUpRight className="h-5 w-5 opacity-50 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent group-hover:opacity-100" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[800] flex items-center justify-center bg-black/75 p-6 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-title"
              onClick={(e) => e.stopPropagation()}
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              className="relative max-h-[90vh] w-full max-w-[560px] overflow-y-auto border border-line bg-raised p-8 sm:p-10"
            >
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setActive(null)}
                className="absolute right-4 top-4 p-2 text-dim hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
              <h3 id="project-title" className="mb-3.5 pr-8 font-display text-[26px] font-semibold">{active.name}</h3>
              <p className="mb-5 text-[14.5px] leading-[1.7] text-dim">{active.description}</p>
              <div className="mb-7 flex flex-wrap gap-2">
                {active.stack.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3.5">
                <LinkButton href={active.github} label="GitHub" />
                <LinkButton href={active.demo} label="Live Demo" primary />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
