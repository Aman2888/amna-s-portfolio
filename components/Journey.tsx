"use client";
import { useEffect, useRef } from "react";
import { jobs } from "@/lib/data";

const bgs = ["var(--pink)", "var(--mint)", "var(--gold)", "var(--bg2)"];
const fgs = ["#fff", "#0b2a2c", "#0b2a2c", "var(--ink)"];
const tilt = ["-2deg", "1.5deg", "-1deg", "2deg"];

// Vertical scrolling drives a horizontal film strip of your career.
export default function Journey() {
  const sec = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const f = () => {
      const s = sec.current, t = track.current;
      if (!s || !t) return;
      const p = Math.min(1, Math.max(0, -s.getBoundingClientRect().top / (s.offsetHeight - innerHeight)));
      t.style.transform = `translateX(${-p * Math.max(0, t.scrollWidth - innerWidth)}px)`;
    };
    addEventListener("scroll", f, { passive: true }); addEventListener("resize", f);
    f();
    return () => { removeEventListener("scroll", f); removeEventListener("resize", f); };
  }, []);
  return (
    <section id="journey" ref={sec} className="journey relative left-1/2 w-screen -translate-x-1/2" style={{ height: `${jobs.length * 70 + 40}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <h2 className="in font-d mb-8 px-6 text-[clamp(2rem,6vw,3.6rem)] font-extrabold leading-none tracking-[-.03em] md:px-[max(1.5rem,calc((100vw-1080px)/2))]">
          Where I’ve <span className="hl">worked</span> <span className="text-[var(--pink)]">→</span>
        </h2>
        <div ref={track} className="track flex w-max gap-7 px-6 py-4 will-change-transform md:px-[max(1.5rem,calc((100vw-1080px)/2))]">
          {jobs.map((j, i) => (
            <article key={j.role} className="flex min-h-[300px] w-[min(82vw,480px)] shrink-0 flex-col justify-between rounded-[32px] border-[3px] border-[var(--ink)] p-8 shadow-[10px_10px_0_var(--ink)]" style={{ background: bgs[i % 4], color: fgs[i % 4], rotate: tilt[i % 4] }}>
              <span className="font-d text-4xl font-extrabold leading-tight opacity-40 md:text-5xl">{j.when}</span>
              <div>
                <h3 className="font-d mb-2 text-2xl font-extrabold leading-tight">{j.role}</h3>
                <p className="opacity-80">{j.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
