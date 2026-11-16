import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { WorkCard } from "./WorkCard";
import { featuredProjects, projects } from "@/lib/projects";

const index = (i: number) => ({ "--i": i }) as CSSProperties;

export function WorkSection() {
  const [featured, ...rest] = featuredProjects;

  return (
    <section
      id="work"
      className="relative scroll-mt-20 border-t border-white/10 px-6 py-20 sm:px-10 sm:py-28 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Selected work"
          count={featuredProjects.length}
          title={
            <>
              Things I&apos;ve built
              <span className="text-slate-500"> and shipped</span>
            </>
          }
        />

        <Reveal variant="group" className="mt-12 space-y-4">
          {featured ? (
            <div className="reveal-item" style={index(0)}>
              <WorkCard project={featured} index={1} layout="wide" />
            </div>
          ) : null}

          <div className="grid gap-4 sm:grid-cols-2">
            {rest.map((project, i) => (
              <div
                key={project.slug}
                className="reveal-item"
                style={index(i + 1)}
              >
                <WorkCard project={project} index={i + 2} layout="grid" />
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <Link
            href="/projects"
            className="group mt-10 inline-flex items-center gap-3 border border-white/10 bg-white/[0.03] py-1.5 pl-4 pr-1.5 transition-colors hover:border-sky-400/50"
          >
            <span className="label text-white transition-colors group-hover:text-sky-300">
              All projects ({String(projects.length).padStart(2, "0")})
            </span>
            <span className="grid size-8 place-items-center bg-sky-400 text-black transition-colors group-hover:bg-sky-300">
              <ArrowUpRight size={15} aria-hidden="true" />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
