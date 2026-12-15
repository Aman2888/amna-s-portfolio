"use client";
import { useEffect, useRef } from "react";

// A grid of dots that swell, glow pink and push away from your cursor.
export default function DotField() {
  const c = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = c.current!, ctx = cv.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gap = 34;
    let w = 0, h = 0, mx = -999, my = -999, raf = 0;
    const size = () => {
      const r = cv.parentElement!.getBoundingClientRect(), d = devicePixelRatio || 1;
      w = r.width; h = r.height; cv.width = w * d; cv.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    const draw = () => {
      const st = getComputedStyle(document.documentElement);
      const ink = st.getPropertyValue("--ink").trim(), pink = st.getPropertyValue("--pink").trim();
      ctx.clearRect(0, 0, w, h);
      for (let x = gap / 2; x < w; x += gap) for (let y = gap / 2; y < h; y += gap) {
        const dx = x - mx, dy = y - my, d = Math.hypot(dx, dy), n = Math.max(0, 1 - d / 160);
        ctx.beginPath();
        ctx.arc(x + (dx / (d || 1)) * n * 18, y + (dy / (d || 1)) * n * 18, 1.4 + n * 4.5, 0, 6.283);
        ctx.fillStyle = n > 0.05 ? pink : ink;
        ctx.globalAlpha = n > 0.05 ? 0.4 + n * 0.6 : 0.22;
        ctx.fill();
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    const mv = (e: MouseEvent) => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
    size(); draw();
    addEventListener("resize", size); addEventListener("mousemove", mv);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", size); removeEventListener("mousemove", mv); };
  }, []);
  return <canvas ref={c} aria-hidden className="absolute inset-0 h-full w-full" style={{ zIndex: -1 }} />;
}
