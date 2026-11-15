import { ArrowUpRight } from "lucide-react";
import { TagPill } from "./TagPill";
import { experiences } from "@/lib/experiences";
import { projects } from "@/lib/projects";

const toolkit = Array.from(
  new Set([
    ...experiences.flatMap((experience) => experience.techs),
    ...projects.flatMap((project) => project.tags),
  ]),
).slice(0, 12);

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 border-t border-white/10 px-6 py-20 sm:px-10 sm:py-28 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <TagPill>About</TagPill>

        <h2 className="display mt-6 max-w-3xl text-[clamp(1.6rem,3.2vw,2.75rem)] font-semibold">
          <span className="text-white">Practical systems, </span>
          <span className="text-slate-500">built to be used</span>
        </h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 text-sm leading-relaxed text-slate-300 sm:text-base lg:col-span-7">
            <p>
              I&apos;m Renz Rendel De Arroz. I build full-stack web and mobile
              applications that solve real problems.
            </p>
            <p>I focus on systems that are practical, reliable, and easy to use.</p>
            <p>
              I learn best by building. I enjoy understanding how systems work
              behind the scenes, from interfaces and databases to application
              logic. My goal is to create products that are useful, scalable, and
              built for the people who use them.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-5">
            <div className="surface p-5">
              <p className="label">Focus</p>
              <p className="mt-3 text-sm text-white">
                Systems that are practical, reliable, and easy to use.
              </p>
            </div>

            <div className="surface p-5">
              <p className="label">Toolkit</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {toolkit.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-slate-300"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface p-5">
              <p className="label">Status</p>
              <div className="mt-3 flex items-center justify-between gap-4">
                <p className="text-sm text-sky-300">Open to work</p>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex min-h-11 items-center gap-2 text-sm text-slate-300 transition-colors hover:text-sky-300"
                >
                  Résumé
                  <ArrowUpRight size={14} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
