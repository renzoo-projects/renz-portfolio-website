import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Magnetic } from "./Magnetic";
import { Navbar } from "./Navbar";
import { PageFrame } from "./PageFrame";
import { Reveal } from "./Reveal";
import { SiteFooter } from "./SiteFooter";
import { TagPill } from "./TagPill";
import {
  clientProjects,
  personalProjects,
  projects,
  type Project,
} from "@/lib/projects";

const byYear = (list: Project[]) =>
  [...list].sort((a, b) => Number(b.year) - Number(a.year));

const groups = [
  {
    id: "client-projects",
    label: "Client projects",
    items: byYear(clientProjects),
  },
  {
    id: "personal-projects",
    label: "Personal projects",
    items: byYear(personalProjects),
  },
];

const index = (i: number) => ({ "--i": i }) as CSSProperties;

function ArchiveRow({ project, index: i }: { project: Project; index: number }) {
  return (
    <li
      id={project.slug}
      className="reveal-item group scroll-mt-24 border-t border-white/10 last:border-b"
      style={index(i % 4)}
    >
      <div className="grid gap-4 py-8 transition-colors sm:grid-cols-12 sm:gap-6 lg:group-hover:bg-white/[0.02]">
        <p className="label sm:col-span-2 lg:pt-1 group-hover:text-sky-300">
          {project.year}
        </p>

        <div className="sm:col-span-2">
          <div className="image-pan overflow-hidden rounded border border-white/10">
            <Image
              src={project.image}
              alt={`${project.title} screenshot`}
              placeholder="blur"
              priority={i < 2}
              sizes="(min-width: 640px) 12rem, 100vw"
              className="h-auto w-full"
            />
          </div>
        </div>

        <div className="sm:col-span-7">
          <h3 className="text-base font-medium text-white">
            {project.title}
            {project.href ? (
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="ml-1.5 inline-block align-baseline text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            ) : null}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-slate-400 transition-colors group-hover:text-slate-300">
            {project.description}
          </p>

          <ul className="mt-3 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-slate-300"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex sm:col-span-1 sm:justify-end">
          {project.href ? (
            <Magnetic strength={5}>
              <Link
                href={project.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`Visit ${project.title} (opens in a new tab)`}
                className="flex size-11 items-center justify-center rounded-full border border-white/10 text-slate-400 transition-colors hover:border-sky-400/50 hover:text-sky-300"
              >
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </Magnetic>
          ) : (
            <span className="label sm:pt-3">—</span>
          )}
        </div>
      </div>
    </li>
  );
}

export function ProjectsArchive() {
  return (
    <div id="top" className="relative isolate min-h-screen bg-black text-white">
      <PageFrame />
      <Navbar />

      <main id="content" className="px-6 pb-24 pt-32 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <header>
              <TagPill>Archive</TagPill>

              <h1 className="display mt-6 text-[clamp(2.5rem,6vw,5rem)] font-bold uppercase">
                Full archive{" "}
                <span className="align-super font-sans text-base font-normal tracking-widest text-slate-400">
                  (
                  <span className="digit">
                    <span className="digit-inner">
                      {String(projects.length).padStart(2, "0")}
                    </span>
                  </span>
                  )
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-400">
                Every project I&apos;ve shipped and kept around to talk about,
                from a client point-of-sale system to personal tools.
              </p>
            </header>
          </Reveal>

          {groups.map((group) => (
            <section
              key={group.id}
              aria-labelledby={`${group.id}-heading`}
              className="mt-14"
            >
              <div className="flex items-baseline justify-between gap-4 pb-4">
                <h2
                  id={`${group.id}-heading`}
                  className="label text-white"
                >
                  {group.label}
                </h2>
                <span className="label">
                  ({String(group.items.length).padStart(2, "0")})
                </span>
              </div>

              <Reveal variant="group">
                <ul>
                  {group.items.map((project, i) => (
                    <ArchiveRow key={project.slug} project={project} index={i} />
                  ))}
                </ul>
              </Reveal>
            </section>
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
