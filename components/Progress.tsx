"use client";
import { useEffect, useRef } from "react";

export default function Progress() {
  const r = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const f = () => {
      const h = document.documentElement;
      if (r.current) r.current.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})`;
    };
    addEventListener("scroll", f, { passive: true });
    f();
    return () => removeEventListener("scroll", f);
  }, []);
  return <div ref={r} className="progress" aria-hidden />;
}
