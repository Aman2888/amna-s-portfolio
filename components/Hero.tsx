"use client";
import { useEffect, useRef, useState } from "react";
import Badge from "./Badge";
import Magnetic from "./Magnetic";

const W = ({ w }: { w: string }) => <>{[...w].map((c, k) => <span key={k} className="ch">{c}</span>)}</>;
const roles = ["full stack developer.", "Flutter app builder.", "Next.js specialist."];
const btn = "inline-block rounded-full px-5 py-3 font-medium no-underline transition hover:rotate-[-3deg] hover:scale-105";

export default function Hero() {
  const [text, setText] = useState("");
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ri = 0, ci = 0, del = false;
    let t: ReturnType<typeof setTimeout>;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      t = setTimeout(() => setText(roles[0]), 0);
      return () => clearTimeout(t);
    }
    const tick = () => {
      const w = roles[ri];
      ci += del ? -1 : 1;
      setText(w.slice(0, ci));
      let ms = del ? 40 : 90;
      if (!del && ci === w.length) { del = true; ms = 1400; }
      else if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; ms = 300; }
      t = setTimeout(tick, ms);
    };
    tick();
    const move = (e: MouseEvent) => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      stage.current?.querySelectorAll<HTMLElement>("[data-m]").forEach((n) => {
        const k = Number(n.dataset.m);
        n.style.transform = `translate(${x * k}px,${y * k}px) rotate(${(x * k) / 4}deg)`;
      });
    };
    addEventListener("mousemove", move);
    return () => { clearTimeout(t); removeEventListener("mousemove", move); };
  }, []);

  return (
    <header className="relative grid min-h-[78vh] items-center pb-[7vh] pt-[4vh]">
      <Badge />
      <div ref={stage} aria-hidden className="pointer-events-none absolute right-0 top-[8%] hidden h-[420px] w-[min(42vw,420px)] md:block">
        <div className="win" data-m="14">
          <i style={{ top: 48, left: 18, width: "55%", height: 14 }} />
          <i style={{ top: 74, left: 18, right: 40, height: 14 }} />
          <i style={{ top: 100, left: 18, width: "70%", height: 14, background: "var(--gold)" }} />
          <i style={{ top: 126, left: 18, right: 80, height: 14, background: "var(--pink)" }} />
        </div>
        <div className="phone" data-m="-22">
          <i style={{ top: 30, left: 14, right: 14, height: 34, background: "var(--pink)" }} />
          <i style={{ top: 78, left: 14, right: 14, height: 34 }} />
          <i style={{ top: 126, left: 14, right: 14, height: 34, background: "var(--gold)" }} />
          <i style={{ top: 174, left: 14, right: 14, height: 34, background: "var(--pink)" }} />
        </div>
      </div>
      <div>
        <h1 aria-label="Amina Binte Irfan" className="font-d mb-5 text-[clamp(3.2rem,12vw,9rem)] font-extrabold leading-[.9] tracking-[-.04em]">
          <span className="rise" style={{ animationDelay: "1.6s" }}><W w="Amina" /></span><br />
          <span className="rise text-[var(--pink)]" style={{ animationDelay: "1.75s" }}><W w="Binte" /></span>{" "}
          <span className="rise" style={{ animationDelay: "1.9s" }}><W w="Irfan" /></span>
        </h1>
        <p className="mb-7 max-w-[34rem] text-xl text-[var(--mute)]">
          I build websites and mobile apps that real teams use every day. Right now I’m a{" "}
          <span className="font-medium text-[var(--gold)]">{text}</span><i className="caret" />
        </p>
        <div className="flex flex-wrap gap-3">
          <Magnetic><a className={`${btn} bg-[var(--gold)] text-[#0b2a2c] hover:bg-[var(--pink)] hover:text-white`} href="#work">See my work</a></Magnetic>
          <Magnetic><a className={`${btn} border-2 border-[var(--line)]`} href="#contact">Say hello</a></Magnetic>
        </div>
      </div>
    </header>
  );
}