import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { TagPill } from "./TagPill";
import { toolkit } from "@/lib/toolkit";

const index = (i: number) => ({ "--i": i }) as CSSProperties;

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 border-t border-white/10 px-6 py-20 sm:px-10 sm:py-28 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <TagPill>About</TagPill>

          <h2 className="display mt-6 max-w-3xl text-[clamp(1.6rem,3.2vw,2.75rem)] font-semibold">
            <span className="text-white">Practical systems, </span>
            <span className="text-slate-500">built to be used</span>
          </h2>
        </Reveal>

        <Reveal
          variant="group"
          className="mt-12 grid gap-10 lg:grid-cols-12"
        >
          <div className="space-y-5 text-sm leading-relaxed text-slate-300 sm:text-base lg:col-span-7">
            <p className="reveal-item" style={index(0)}>
              I&apos;m Renz Rendel De Arroz. I build full-stack web and mobile
              applications that solve real problems.
            </p>
            <p className="reveal-item" style={index(1)}>
              I focus on systems that are practical, reliable, and easy to use.
            </p>
            <p className="reveal-item" style={index(2)}>
              I learn best by building. I enjoy understanding how systems work
              behind the scenes, from interfaces and databases to application
              logic. My goal is to create products that are useful, scalable, and
              built for the people who use them.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-5">
            <div className="surface hover-lift reveal-item p-5" style={index(3)}>
              <p className="label">Focus</p>
              <p className="mt-3 text-sm text-white">
                Systems that are practical, reliable, and easy to use.
              </p>
            </div>

            <div className="surface hover-lift reveal-item p-5" style={index(4)}>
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

            <div className="surface hover-lift reveal-item p-5" style={index(5)}>
              <p className="label">Status</p>
              <div className="mt-3 flex items-center justify-between gap-4">
                <p className="text-sm text-sky-300">
                  <span className="mr-2 inline-block size-1.5 animate-pulse rounded-full bg-sky-300 align-middle motion-reduce:animate-none" />
                  Open to work
                </p>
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
        </Reveal>
      </div>
    </section>
  );
}
