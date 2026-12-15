"use client";
import { useEffect, useState } from "react";

export default function FloatNav() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const f = () => setOn(scrollY > 500);
    addEventListener("scroll", f, { passive: true });
    f();
    return () => removeEventListener("scroll", f);
  }, []);
  const a = "rounded-full px-4 py-2 transition hover:bg-[var(--gold)] hover:text-[#0b2a2c]";
  return (
    <nav aria-label="Sections" style={{ background: "color-mix(in srgb, var(--bg) 80%, transparent)" }}
      className={`fixed left-1/2 top-4 z-[56] flex -translate-x-1/2 gap-1 rounded-full border-[3px] border-[var(--ink)] p-1 text-sm font-medium backdrop-blur-md transition duration-500 ${on ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-24 opacity-0"}`}>
      <a className={a} href="#work">Work</a><a className={a} href="#journey">Journey</a><a className={a} href="#contact">Contact</a>
    </nav>
  );
}
