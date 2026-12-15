"use client";
import { useEffect, useRef } from "react";

// Soft glowing orbs behind the page that drift with scroll and mouse.
export default function Aurora() {
  const r = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let mx = 0, my = 0;
    const f = () => {
      Array.from(r.current?.children ?? []).forEach((c, i) => {
        (c as HTMLElement).style.transform = `translate(${mx * (i + 1) * 40}px,${-scrollY * (0.08 + i * 0.06) + my * (i + 1) * 40}px)`;
      });
    };
    const m = (e: MouseEvent) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; f(); };
    addEventListener("scroll", f, { passive: true });
    addEventListener("mousemove", m);
    f();
    return () => { removeEventListener("scroll", f); removeEventListener("mousemove", m); };
  }, []);
  return (
    <div ref={r} aria-hidden className="aurora">
      <i style={{ width: 520, height: 520, right: "-8%", top: "4%", background: "var(--pink)" }} />
      <i style={{ width: 600, height: 600, left: "-14%", top: "48%", background: "var(--mint)" }} />
      <i style={{ width: 420, height: 420, right: "6%", top: "62%", background: "var(--gold)" }} />
    </div>
  );
}
