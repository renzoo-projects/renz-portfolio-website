import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { experiences } from "@/lib/experiences";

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

        <ul className="mt-12">
          {experiences.map((experience) => (
            <li
              key={experience.title}
              className="group border-t border-white/10 last:border-b"
            >
              <div className="grid gap-4 py-8 transition-colors lg:grid-cols-12 lg:gap-8 lg:group-hover:bg-white/[0.02]">
                <p className="label lg:col-span-2 lg:pt-1">{experience.period}</p>

                <div className="lg:col-span-7">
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
      </div>
    </section>
  );
}
