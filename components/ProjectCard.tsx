"use client";
import { useRef } from "react";
import type { Project } from "@/lib/data";

const bar = "animate-pulse rounded-lg bg-[#0b2a2c]/20";

function BrowserMock() {
  return (
    <div className="w-[min(100%,340px)] overflow-hidden rounded-2xl border-[3px] border-[#0b2a2c] bg-[#fff3dc] shadow-[8px_8px_0_#0b2a2c]">
      <div className="flex gap-1.5 border-b-[3px] border-[#0b2a2c] p-2.5">
        <i className="h-2.5 w-2.5 rounded-full bg-[#ff3d8b]" /><i className="h-2.5 w-2.5 rounded-full bg-[#ffc83d]" /><i className="h-2.5 w-2.5 rounded-full bg-[#7be0c3]" />
      </div>
      <div className="space-y-3 p-4">
        <div className="h-20 animate-pulse rounded-xl bg-[#ff3d8b]/70" />
        <div className={`${bar} h-3 w-3/4`} /><div className={`${bar} h-3 w-1/2`} />
        <div className="grid grid-cols-3 gap-2"><div className="h-12 rounded-lg bg-[#7be0c3]" /><div className="h-12 rounded-lg bg-[#ffc83d]" /><div className="h-12 rounded-lg bg-[#7be0c3]" /></div>
      </div>
    </div>
  );
}

function PhoneMock() {
  return (
    <div className="h-[290px] w-[150px] rounded-[30px] border-[3px] border-[#0b2a2c] bg-[#fff3dc] p-3 shadow-[8px_8px_0_#0b2a2c]">
      <div className="mx-auto mb-3 h-2 w-12 rounded-full bg-[#0b2a2c]" />
      <div className="mb-3 h-24 animate-pulse rounded-2xl bg-[#ff3d8b]/70" />
      <div className={`${bar} mb-2 h-3`} /><div className={`${bar} mb-3 h-3 w-2/3`} />
      <div className="grid grid-cols-2 gap-2"><div className="h-14 rounded-xl bg-[#7be0c3]" /><div className="h-14 rounded-xl bg-[#ffc83d]" /></div>
    </div>
  );
}

export default function ProjectCard({ p, i }: { p: Project; i: number }) {
  const m = useRef<HTMLDivElement>(null);
  const tilt = (e: React.MouseEvent) => {
    const b = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
    if (m.current) m.current.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
  };
  return (
    <article
      onMouseMove={tilt}
      onMouseLeave={() => { if (m.current) m.current.style.transform = ""; }}
      className="sticky origin-top will-change-transform mb-10 grid gap-8 rounded-[32px] border-[3px] border-[var(--ink)] p-7 shadow-[10px_10px_0_var(--ink)] md:grid-cols-2 md:p-10"
      style={{ background: p.bg, color: p.fg, top: `calc(5rem + ${i * 1.1}rem)` }}
    >
      <div className="flex flex-col justify-center">
        <span className="font-d text-7xl font-extrabold leading-none opacity-30">0{i + 1}</span>
        <h3 className="font-d mb-3 text-3xl font-extrabold leading-tight">{p.title}</h3>
        <p className="mb-4 opacity-80">{p.text}</p>
        <div className="mb-5 flex flex-wrap gap-2">
          {p.tags.map((t) => <span key={t} className="rounded-full border-2 border-current px-3 text-sm opacity-80">{t}</span>)}
        </div>
        <a href={p.href} className="w-fit rounded-full bg-[#0b2a2c] px-5 py-2.5 font-medium text-[#fff3dc] transition hover:scale-105">{p.cta} →</a>
      </div>
      <div className="grid place-items-center py-4">
        <div ref={m} className="transition-transform duration-150 will-change-transform">
          {p.img ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.img} alt={p.title} className="max-h-[320px] rounded-2xl border-[3px] border-[#0b2a2c] shadow-[8px_8px_0_#0b2a2c]" />
          ) : p.tags.includes("Flutter") ? <PhoneMock /> : <BrowserMock />}
        </div>
      </div>
    </article>
  );
}
