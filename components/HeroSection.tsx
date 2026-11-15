import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Asterisk } from "lucide-react";
import { TagPill } from "./TagPill";
import { featuredProjects } from "@/lib/projects";
import { site } from "@/lib/site";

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
        <p className="mt-1 truncate text-sm text-white">Renz Rendel De Arroz</p>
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
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden px-6 pb-10 pt-24 sm:px-10 lg:px-16">
      <span
        aria-hidden="true"
        className="display pointer-events-none absolute -top-10 left-1/2 -z-10 -translate-x-1/2 select-none text-[22vw] font-bold uppercase text-white/[0.03]"
      >
        Renz
      </span>

      <div className="flex items-center justify-between">
        <p className="label">© 2026</p>
        <TagPill>Open to work</TagPill>
      </div>

      <div className="flex flex-1 flex-col justify-center py-12">
        <p className="display max-w-4xl text-[clamp(2rem,5vw,4rem)] font-semibold lg:max-w-[52%]">
          <span className="text-white">I build reliable systems </span>
          <span className="text-slate-500">and intuitive interfaces</span>
        </p>

        <div className="mt-10 grid w-full max-w-sm gap-3 sm:grid-cols-2 lg:hidden">
          <ProjectCard />
          <TalkCard />
        </div>
      </div>

      <div>
        <h1 className="display text-[clamp(3rem,11vw,8.5rem)] font-bold uppercase leading-[0.92] text-white">
          Renz Rendel
          <br />
          De Arroz
        </h1>
        <p className="label mt-8 hidden justify-end lg:flex">Scroll to explore ↓</p>
      </div>

      <div className="pointer-events-none absolute inset-y-0 right-6 hidden w-72 flex-col justify-center gap-4 lg:right-16 lg:flex">
        <div className="pointer-events-auto">
          <ProjectCard />
        </div>
        <div className="pointer-events-auto">
          <TalkCard />
        </div>
      </div>
    </section>
  );
}
