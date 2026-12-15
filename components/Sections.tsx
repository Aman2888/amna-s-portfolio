import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import ProjectStack from "./ProjectStack";
import CopyEmail from "./CopyEmail";
import { jobs, skills, ribbon, links, stats } from "@/lib/data";

const h2 = "font-d mb-10 text-[clamp(2rem,6vw,3.6rem)] font-extrabold leading-none tracking-[-.03em]";
const pill = "inline-block rounded-full border-2 border-[var(--line)] px-5 py-3 font-medium no-underline transition hover:rotate-[-3deg] hover:scale-105";

export function Ribbon() {
  const items = [...ribbon, ...ribbon].flatMap((s, i) => [<span key={`a${i}`}>{s}</span>, <span key={`b${i}`}>✦</span>]);
  return (
    <div aria-hidden className="overflow-hidden py-10">
      <div className="-mx-[4vw] -rotate-2 border-y-[3px] border-[var(--ink)] bg-[var(--pink)] text-white">
        <div className="mq font-d py-3 text-2xl font-extrabold">{items}</div>
      </div>
      <div className="-mx-[4vw] -mt-14 rotate-2 border-y-[3px] border-[var(--ink)] bg-[var(--mint)] text-[#0b2a2c]">
        <div className="mq mq-rev font-d py-3 text-2xl font-extrabold">{items}</div>
      </div>
    </div>
  );
}

export function Stats() {
  return (
    <section className="grid gap-4 pt-6 sm:grid-cols-3">
      {stats.map((s) => (
        <Reveal key={s.t} className="rounded-[24px] border-[3px] border-[var(--ink)] p-6">
          <div className="font-d text-4xl font-extrabold text-[var(--gold)]">{s.n}</div>
          <div className="text-[var(--mute)]">{s.t}</div>
        </Reveal>
      ))}
    </section>
  );
}

export function Projects() {
  return (
    <section id="work" className="pt-24">
      <Reveal><h2 className={h2}>Work that’s <span className="hl">live</span></h2></Reveal>
      <ProjectStack />
    </section>
  );
}

export function Experience() {
  return (
    <section className="pt-24">
      <Reveal><h2 className={h2}>Where I’ve <span className="hl">worked</span></h2></Reveal>
      <div className="ml-2 border-l-4 border-dashed border-[var(--line)] pl-8">
        {jobs.map((j, i) => (
          <Reveal key={j.role} from={i % 2 ? "from-r" : "from-l"} className="relative mb-9">
            <span className={`absolute -left-[2.75rem] top-2 h-[18px] w-[18px] rounded-full border-[3px] border-[var(--bg)] ${i === 0 ? "dot-live bg-[var(--pink)]" : "bg-[var(--gold)]"}`} />
            <h3 className="font-d text-2xl font-extrabold">{j.role}</h3>
            <small className="font-medium text-[var(--gold)]">{j.when}</small>
            <p className="mt-1 text-[var(--mute)]">{j.text}</p>
          </Reveal>
        ))}
      </div>
      <Reveal from="from-z" className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((s, i) => (
          <div key={s.t} style={{ rotate: ["-2deg", "1.5deg", "-1deg", "2deg"][i] }} className={`transition hover:!rotate-0 hover:scale-105 rounded-[20px] border-[3px] border-[var(--ink)] p-5 ${s.c}`}>
            <b className="font-d mb-1 block text-lg font-extrabold">{s.t}</b>{s.d}
          </div>
        ))}
      </Reveal>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="pb-12 pt-28 text-center">
      <Reveal>
        <h2 className={`${h2} text-[clamp(2.4rem,9vw,6.5rem)]`}>Let’s build <span className="hl">something.</span></h2>
        <div className="flex flex-wrap justify-center gap-3">
          <Magnetic><CopyEmail /></Magnetic>
          {/* <Magnetic><a className={pill} href={`tel:${links.tel}`}>{links.phone}</a></Magnetic> */}
          <Magnetic><a className={pill} href={links.linkedin}>LinkedIn</a></Magnetic>
          {/* <Magnetic><a className={pill} href={links.github}>GitHub</a></Magnetic> */}
        </div>
      </Reveal>
    </section>
  );
}
