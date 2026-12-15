"use client";
import { useEffect, useState } from "react";

export default function Loader() {
  const [n, setN] = useState(0);
  const [out, setOut] = useState(false);
  useEffect(() => {
    let v = 0;
    const id = setInterval(() => {
      v = Math.min(100, v + Math.ceil(Math.random() * 9));
      setN(v);
      if (v >= 100) { clearInterval(id); setTimeout(() => setOut(true), 350); }
    }, 45);
    return () => clearInterval(id);
  }, []);
  return (
    <div aria-hidden className={`loader ${out ? "loader-out" : ""}`}>
      <div className="font-d text-[clamp(5rem,22vw,14rem)] font-extrabold leading-none text-[var(--pink)]">{n}</div>
      <div className="font-d text-xl font-extrabold tracking-wide text-[var(--gold)]">Amina.dev ✦ loading</div>
    </div>
  );
}
