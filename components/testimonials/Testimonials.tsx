"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { testimonials } from "@/data/testimonials";
import { SectionHead } from "@/components/ui/SectionHead";

export function Testimonials() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % testimonials.length), 6000);
    return () => clearInterval(t);
  }, [i]);

  const t = testimonials[i];

  return (
    <section id="testimonials" className="section">
      <div className="wrap">
        <SectionHead index="09" label="Testimonials" title="In Their Words." />
        <div className="border-y border-line py-14" aria-live="polite">
          <div className="min-h-[190px]">
            <AnimatePresence mode="wait">
              <motion.figure
                key={i}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.4 }}
              >
                <blockquote className="max-w-[760px] font-display text-[clamp(20px,2.6vw,28px)] leading-[1.5]">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 text-sm text-dim">
                  <strong className="text-ink">{t.name}</strong> — {t.role}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
          <div className="mt-8 flex gap-3">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Show testimonial ${idx + 1}`}
                aria-current={idx === i}
                onClick={() => setI(idx)}
                className={`h-2 rounded-full transition-all ${idx === i ? "w-6 bg-accent" : "w-2 bg-line"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
