"use client";
import { useEffect, useRef } from "react";

export function CursorGlow() {
  const glow = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    const g = glow.current;
    const d = dot.current;
    if (!g || !d) return;
    g.style.opacity = "1";
    d.style.opacity = "1";

    const onMove = (e: MouseEvent) => {
      g.style.transform = `translate(${e.clientX - 210}px, ${e.clientY - 210}px)`;
      d.style.transform = `translate(${e.clientX - 5}px, ${e.clientY - 5}px)`;
    };
    const onOver = (e: MouseEvent) => {
      const interactive = (e.target as HTMLElement).closest("a, button");
      d.style.width = d.style.height = interactive ? "26px" : "10px";
      d.style.marginLeft = d.style.marginTop = interactive ? "-8px" : "0";
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);

  return (
    <>
      <div
        ref={glow}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[1] h-[420px] w-[420px] rounded-full opacity-0 transition-opacity"
        style={{ background: "radial-gradient(circle, rgba(251,211,1,0.09) 0%, rgba(251,211,1,0) 70%)" }}
      />
      <div
        ref={dot}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2.5 w-2.5 rounded-full bg-accent opacity-0 mix-blend-difference transition-[width,height,margin] duration-150"
      />
    </>
  );
}
