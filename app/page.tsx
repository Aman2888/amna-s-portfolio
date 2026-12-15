import Hero from "@/components/Hero";
import ScrollText from "@/components/ScrollText";
import { Ribbon, Stats, Projects, Experience, Contact } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <div className="mx-auto max-w-[1080px] px-5">
        <nav className="flex items-center justify-between py-5">
          <b className="font-d text-xl font-extrabold">Amina.dev</b>
          <a href="#contact" className="rounded-full border-2 border-[var(--line)] px-4 py-2 text-sm">Hire me</a>
        </nav>
        <Hero />
      </div>
      <Ribbon />
      <main className="mx-auto max-w-[1080px] px-5">
        <Stats />
        <ScrollText text="FULL STACK ✦ FLUTTER ✦ NEXT.JS ✦" />
        <Projects />
        <Experience />
        <ScrollText text="LET’S BUILD ✦ LET’S TALK ✦" dir={-1} />
        <Contact />
        <footer className="py-8 text-center text-sm text-[var(--mute)]">Amina Binte Irfan, Sadiqabad, Punjab, Pakistan</footer>
      </main>
    </>
  );
}
