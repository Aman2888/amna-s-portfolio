"use client";
import { useEffect, useRef } from "react";

// Custom cursor. It only shows while a real mouse is in use.
// Any touch or pen input hides it, so phones, tablets and touch laptops never get a stuck dot.
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    let x = 0, y = 0, rx = 0, ry = 0, rs = 1, target = 1, raf = 0, shown = false;

    function loop() {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18; rs += (target - rs) * 0.2;
      if (dot.current) dot.current.style.transform = `translate(${x}px,${y}px)`;
      if (ring.current) ring.current.style.transform = `translate(${rx}px,${ry}px) scale(${rs})`;
      const settled = Math.abs(x - rx) < 0.1 && Math.abs(y - ry) < 0.1 && Math.abs(target - rs) < 0.01;
      raf = shown && !settled ? requestAnimationFrame(loop) : 0;
    }
    function wake() { if (!raf && shown) raf = requestAnimationFrame(loop); }
    function show(on: boolean) {
      if (on === shown) return;
      shown = on;
      root.classList.toggle("has-cursor", on);
      if (!on) { cancelAnimationFrame(raf); raf = 0; }
    }

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") { show(false); return; }
      x = e.clientX; y = e.clientY;
      if (!shown) { rx = x; ry = y; show(true); }
      target = (e.target as Element | null)?.closest("a,button,[role=button]") ? 1.9 : 1;
      wake();
    };
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") { show(false); return; }
      target = 0.8; wake();
    };
    const up = () => { target = 1; wake(); };
    const leave = () => show(false);

    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerdown", down, { passive: true });
    addEventListener("pointerup", up, { passive: true });
    root.addEventListener("mouseleave", leave);
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", down);
      removeEventListener("pointerup", up);
      root.removeEventListener("mouseleave", leave);
      cancelAnimationFrame(raf);
      root.classList.remove("has-cursor");
    };
  }, []);

  return (<><div ref={ring} className="cur-ring" aria-hidden /><div ref={dot} className="cur-dot" aria-hidden /></>);
}