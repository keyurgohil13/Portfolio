"use client";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { Magnetic } from "@/components/ui/Magnetic";

const links = site.nav.filter((n) => n.label !== "Home");

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[500] border-b transition-all duration-300 ${
        scrolled ? "border-line bg-bg/70 py-3.5 backdrop-blur-[14px]" : "border-transparent py-5"
      }`}
    >
      <div className="wrap flex items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Keyur Gohil — home">
          <Image src="/logo/logo-mark.png" alt="" width={36} height={36} className="h-9 w-9 object-contain" priority />
          <span className="font-display text-base font-semibold">{site.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="group relative py-1 text-sm text-dim transition-colors hover:text-ink">
              {l.label}
              <span className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <Magnetic className="hidden md:inline-block">
            <a href="#contact" className="btn btn-primary !px-5 !py-2.5">{"Let's Connect"}</a>
          </Magnetic>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="relative z-[600] flex h-11 w-11 flex-col items-center justify-center gap-[5px] md:hidden"
          >
            <span className={`h-0.5 w-[22px] bg-ink transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`h-0.5 w-[22px] bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-[22px] bg-ink transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.77, 0, 0.18, 1] }}
            className="fixed inset-0 z-[550] flex flex-col justify-center gap-7 bg-bg p-10"
          >
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="font-display text-4xl font-semibold">
                {l.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary mt-3 w-fit">
              {"Let's Connect"}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
