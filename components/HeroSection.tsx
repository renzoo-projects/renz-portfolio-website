import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight, Asterisk } from "lucide-react";
import { BlurText } from "./BlurText";
import { TagPill } from "./TagPill";
import { featuredProjects } from "@/lib/projects";
import { site } from "@/lib/site";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

function ProjectCard() {
  const project = featuredProjects[0];

  return (
    <Link
      href={`/projects#${project.slug}`}
      className="surface group block p-3 transition-colors hover:border-sky-400/40"
    >
      <Image
        src={project.image}
        alt={`${project.title} screenshot`}
        priority
        placeholder="blur"
        sizes="(min-width: 1024px) 18rem, 100vw"
        className="aspect-[4/3] w-full object-cover"
      />
      <div className="mt-3 flex items-center gap-1.5">
        <Asterisk size={11} aria-hidden="true" className="text-sky-300" />
        <span className="label text-slate-300">Lucky 8 / POS System</span>
        <ArrowUpRight
          size={12}
          aria-hidden="true"
          className="ml-auto text-slate-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </div>
    </Link>
  );
}

function TalkCard() {
  return (
    <div className="surface flex items-center gap-3 p-3">
      <span
        aria-hidden="true"
        className="grid size-11 shrink-0 place-items-center rounded bg-sky-400/10 text-xs font-semibold tracking-widest text-sky-300"
      >
        RD
      </span>

      <div className="min-w-0 flex-1">
        <p className="label">Let&apos;s talk</p>
        <p className="mt-1 text-sm text-white">Renz Rendel De Arroz</p>
        <p className="text-xs text-slate-400">Software Engineer</p>
      </div>

      <a
        href={site.email ? `mailto:${site.email}` : site.socials.linkedin}
        {...(site.email
          ? {}
          : { target: "_blank", rel: "noreferrer noopener" })}
        aria-label="Get in touch"
        className="flex size-11 shrink-0 items-center justify-center rounded border border-white/10 text-white transition-colors hover:border-sky-400/60 hover:text-sky-300"
      >
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative isolate mx-auto flex min-h-[100svh] w-full max-w-[80rem] flex-col overflow-hidden px-6 pb-10 pt-24 sm:px-10 lg:px-16">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 left-1/2 -z-10 -translate-x-1/2 select-none"
      >
        <span className="watermark display block text-[22vw] font-bold uppercase text-white/[0.03]">
          Renz
        </span>
      </span>

      {/* At lg the project cards float in the right rail, so the meta row
          stacks on the left (and shrinks to its content) instead of putting
          the pill underneath the cards. */}
      <div className="fade-in relative flex items-center justify-between gap-3 lg:w-fit lg:justify-start">
        <p className="label shrink-0">© 2026</p>
        <TagPill className="shrink-0">Open to work</TagPill>
      </div>

      <div className="flex flex-1 flex-col justify-center py-12">
        <BlurText
          text="I build reliable systems and intuitive interfaces"
          mutedFrom={4}
          delay={100}
          className="display max-w-4xl text-[clamp(2rem,5vw,4rem)] font-semibold text-white lg:max-w-[52%]"
        />
      </div>

      <div className="grid w-full max-w-sm gap-3 md:max-w-xl md:grid-cols-2 lg:pointer-events-none lg:absolute lg:inset-y-0 lg:right-16 lg:w-72 lg:max-w-none lg:grid-cols-1 lg:content-start lg:gap-4 lg:pt-24">
        <div className="drift-in pointer-events-auto" style={delay(220)}>
          <ProjectCard />
        </div>
        <div className="drift-in pointer-events-auto" style={delay(340)}>
          <TalkCard />
        </div>
      </div>

      <div className="mt-10 lg:mt-0">
        <h1 className="display text-[clamp(3rem,9vw,8rem)] font-bold uppercase leading-[0.92] text-white">
          <span className="mask-line">
            <span className="mask-line-inner" style={delay(380)}>
              Renz Rendel
            </span>
          </span>
          <br />
          <span className="mask-line">
            <span className="mask-line-inner" style={delay(500)}>
              De Arroz
            </span>
          </span>
        </h1>
        <p
          className="fade-in label mt-8 hidden justify-end lg:flex"
          style={delay(700)}
        >
          Scroll to explore ↓
        </p>
      </div>
    </section>
  );
}
