"use client";
import { useEffect, useRef } from "react";

// Huge outlined text that slides sideways as you scroll past it.
export default function ScrollText({ text, dir = 1 }: { text: string; dir?: 1 | -1 }) {
  const r = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const f = () => {
      const el = r.current;
      if (!el) return;
      el.style.transform = `translateX(${dir * (el.getBoundingClientRect().top - innerHeight / 2) * 0.7}px)`;
    };
    addEventListener("scroll", f, { passive: true });
    f();
    return () => removeEventListener("scroll", f);
  }, [dir]);
  return (
    <div aria-hidden className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden py-10">
      <div ref={r} className="outline-text font-d whitespace-nowrap text-[clamp(4rem,14vw,11rem)] font-extrabold leading-none">{text} {text} {text}</div>
    </div>
  );
}
