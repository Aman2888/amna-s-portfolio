"use client";
import { useRef } from "react";

export default function Magnetic({ children }: { children: React.ReactNode }) {
  const r = useRef<HTMLSpanElement>(null);
  return (
    <span
      ref={r}
      className="inline-block transition-transform duration-200"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return; // touch taps must not leave the button displaced
        const b = r.current!.getBoundingClientRect();
        r.current!.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * 0.25}px,${(e.clientY - b.top - b.height / 2) * 0.35}px)`;
      }}
      onPointerLeave={() => { r.current!.style.transform = ""; }}
      onPointerCancel={() => { r.current!.style.transform = ""; }}
    >
      {children}
    </span>
  );
}