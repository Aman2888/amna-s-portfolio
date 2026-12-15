"use client";
import { useEffect, useRef } from "react";
import { projects } from "@/lib/data";
import ProjectCard from "./ProjectCard";

// As the next card slides over a card, that card shrinks, tilts and dims.
export default function ProjectStack() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const f = () => {
      const cards = Array.from(box.current?.children ?? []) as HTMLElement[];
      cards.forEach((c, i) => {
        const nx = cards[i + 1];
        let cover = 0;
        if (nx) {
          const a = c.getBoundingClientRect(), b = nx.getBoundingClientRect();
          cover = Math.min(1, Math.max(0, 1 - (b.top - a.top - 16) / a.height));
        }
        const dir = i % 2 ? 1 : -1;
        c.style.transform = `scale(${1 - cover * 0.08}) rotate(${dir * cover * 2.4}deg)`;
        c.style.filter = `brightness(${1 - cover * 0.45}) saturate(${1 - cover * 0.3})`;
      });
    };
    addEventListener("scroll", f, { passive: true });
    f();
    return () => removeEventListener("scroll", f);
  }, []);
  return <div ref={box}>{projects.map((p, i) => <ProjectCard key={p.name} p={p} i={i} />)}</div>;
}
