import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { WorkCard } from "./WorkCard";
import { featuredProjects, projects } from "@/lib/projects";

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

        <div className="mt-12 space-y-4">
          {featured ? (
            <WorkCard project={featured} index={1} layout="wide" priority />
          ) : null}

          <div className="grid gap-4 sm:grid-cols-2">
            {rest.map((project, index) => (
              <WorkCard
                key={project.slug}
                project={project}
                index={index + 2}
                layout="grid"
              />
            ))}
          </div>
        </div>

        <Link
          href="/projects"
          className="hairline-t mt-10 flex items-center justify-between py-5 text-slate-300 transition-colors hover:text-sky-300"
        >
          <span className="label">
            View full archive ({String(projects.length).padStart(2, "0")})
          </span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
