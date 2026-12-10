"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { site } from "@/data/site";
import { Magnetic } from "@/components/ui/Magnetic";
import { heroTech } from "@/data/heroTech";

const sparks = ["left-[12%] top-[18%]", "right-[14%] top-[28%]", "left-[22%] bottom-[16%]", "right-[20%] bottom-[22%]","right-[20%] bottom-[33%]","right-[12%] bottom-[12%]","right-[40%] bottom-[22%]"];

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pb-10 pt-[120px]">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-9 inline-flex items-center gap-2.5 rounded-full border border-line px-4 py-2 text-xs uppercase tracking-[0.08em] text-dim"
          >
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
            {site.badge}
          </motion.div>

          <h1 className="font-display text-[clamp(44px,7.4vw,104px)] font-bold leading-[0.98] tracking-[-0.02em]">
            {site.headline.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className={`block ${i === 1 ? "text-accent" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.15 + i * 0.1, ease: [0.2, 0.7, 0.2, 1] }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-7 max-w-[560px] text-[17px] leading-[1.7] text-dim"
          >
            {site.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Magnetic><a href="#journey" className="btn btn-primary">Explore My Journey</a></Magnetic>
            <Magnetic><a href="#contact" className="btn btn-outline">{"Let's Connect"}</a></Magnetic>
          </motion.div>

          <p className="mt-8 flex items-center gap-2.5 text-[13px] text-dim">
            <span className="h-px w-[26px] bg-line" />
            {site.location}
          </p>
        </div>

        <div className="relative mx-auto flex aspect-square w-full max-w-[460px] items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-line" />
          <div className="spin-slow-rev absolute inset-10 rounded-full border border-dashed border-[#242400]" />
          <div aria-hidden="true" className="absolute left-[16%] top-[12%] aspect-square w-[68%] rounded-full bg-accent" />
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-[8%]  z-[2] w-[92%] -translate-x-1/2"
            style={{ maskImage: "linear-gradient(to bottom, #000 88%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, #000 88%, transparent 100%)"}}
          >
            <Image
              src="/logo/portrait.png"
              alt="Portrait of Keyur Gohil"
              width={810}
              height={814}
              priority
              className="h-auto w-full"
            />
          </motion.div>
          {/* <div className="absolute bottom-[4%] left-[2%] z-[3] flex h-16 w-16 items-center justify-center border border-line bg-bg">
            <Image src="/logo/logo-mark.png" alt="Keyur Gohil logo" width={48} height={48} className="h-12 w-12 object-contain" />
          </div> */}
          {/* {heroTech.map((t, i) => {
            const rad = (t.angle * Math.PI) / 180;
            const left = 50 + 46 * Math.cos(rad);
            const top = 50 + 46 * Math.sin(rad);
            return (
              <motion.div
                key={t.name}
                title={t.name}
                className="group absolute z-[4] flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-line bg-bg/90 backdrop-blur-sm transition-colors hover:border-accent sm:h-11 sm:w-11"
                style={{ left: `${left}%`, top: `${top}%` }}
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4 + (i % 3), repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
              >
                <svg viewBox="0 0 24 24" role="img" aria-label={t.name} className="h-5 w-5 fill-ink/80 transition-colors group-hover:fill-accent sm:h-6 sm:w-6">
                  <path d={t.path} />
                </svg>
              </motion.div>
            );
          })} */}
          {sparks.map((pos, i) => (
            <motion.span
              key={pos}
              aria-hidden="true"
              className={`absolute h-1 w-1 rounded-full bg-accent ${pos}`}
              animate={{ y: [0, -10, 0], opacity: [0.2, 0.6, 0.2] }}
              transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
