"use client";
import { useState } from "react";
import { links } from "@/lib/data";

export default function CopyEmail() {
  const [ok, setOk] = useState(false);
  return (
    <button
      onClick={() => { navigator.clipboard?.writeText(links.email); setOk(true); setTimeout(() => setOk(false), 1800); }}
      className="rounded-full bg-[var(--gold)] px-5 py-3 font-medium text-[#0b2a2c] transition hover:rotate-[-3deg] hover:scale-105"
    >
      {ok ? "Copied ✦" : `Copy email: ${links.email}`}
    </button>
  );
}
