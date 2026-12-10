"use client";
import { motion } from "framer-motion";
import { impactSteps } from "@/data/philosophy";
import { SectionHead } from "@/components/ui/SectionHead";

export function Impact() {
  return (
    <section id="impact" className="section">
      <div className="wrap">
        <SectionHead index="07" label="Learning Impact" title="From Learning to Building." />
        <ol className="flex flex-col items-start gap-0 sm:flex-row sm:flex-wrap sm:items-center">
          {impactSteps.map((s, i) => (
            <motion.li
              key={s}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              className="flex flex-col items-start sm:flex-row sm:items-center"
            >
              <span className="border border-accent px-6 py-5 font-display text-[15px]">{s}</span>
              {i < impactSteps.length - 1 && (
                <span aria-hidden="true" className="px-4 py-2 text-dim sm:py-0">
                  <span className="hidden sm:inline">→</span>
                  <span className="pl-6 sm:hidden">↓</span>
                </span>
              )}
            </motion.li>
          ))}
        </ol>
        <p className="mt-10 max-w-[480px] text-[15px] leading-[1.7] text-dim">
          Concept → Practice → Project → Confidence. Every student moves through this loop more than once — that repetition is
          where real capability comes from.
        </p>
      </div>
    </section>
  );
}
