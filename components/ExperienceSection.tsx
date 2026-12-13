import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { experiences } from "@/lib/experiences";

const index = (i: number) => ({ "--i": i }) as CSSProperties;

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative scroll-mt-20 border-t border-white/10 px-6 py-20 sm:px-10 sm:py-28 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Experience"
          count={experiences.length}
          title={
            <>
              Where I&apos;ve worked
              <span className="text-slate-500"> so far</span>
            </>
          }
        />

        <Reveal variant="group" className="mt-12">
          <ul>
            {experiences.map((experience, i) => (
              <li
                key={experience.title}
                className="reveal-item group border-t border-white/10 last:border-b"
                style={index(i)}
              >
                <div className="grid gap-4 py-8 transition-colors lg:grid-cols-12 lg:gap-x-10 lg:group-hover:bg-white/[0.02]">
                  <p className="label lg:col-span-3 lg:pt-1 group-hover:text-sky-300">
                    {experience.period}
                  </p>

                <div className="lg:col-span-6">
                  <h3 className="text-base font-medium text-white">
                    {experience.title}
                  </h3>

                  {experience.href ? (
                    <a
                      href={experience.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mt-1 inline-flex items-center gap-1 text-sm italic text-slate-400 underline-offset-4 transition-colors hover:text-sky-300 hover:underline"
                    >
                      {experience.organization}
                      <ArrowUpRight
                        size={13}
                        aria-hidden="true"
                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ) : (
                    <p className="mt-1 text-sm italic text-slate-400">
                      {experience.organization}
                    </p>
                  )}

                  <p className="mt-3 text-sm leading-relaxed text-slate-400 transition-colors group-hover:text-slate-300">
                    {experience.description}
                  </p>
                </div>

                <ul className="flex flex-wrap content-start gap-2 lg:col-span-3 lg:justify-end">
                  {experience.techs.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-slate-300"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
