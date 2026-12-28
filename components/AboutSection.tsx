import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { TagPill } from "./TagPill";

const index = (i: number) => ({ "--i": i }) as CSSProperties;

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 border-t border-white/10 px-6 py-20 sm:px-10 sm:py-28 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-3 lg:pt-2">
            <TagPill>About</TagPill>
          </div>

          <h2 className="display max-w-3xl text-[clamp(1.6rem,3.2vw,2.75rem)] font-semibold lg:col-span-9">
            <span className="text-white">Practical systems, </span>
            <span className="text-slate-500">built to be used</span>
          </h2>
        </Reveal>

        <Reveal
          variant="group"
          className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-x-10"
        >
          <div className="space-y-5 text-sm leading-relaxed text-slate-300 sm:text-base lg:col-span-5 lg:col-start-4">
            <p className="reveal-item" style={index(0)}>
              I&apos;m Renz Rendel De Arroz, Founder &amp; Lead Engineer of ARROZ IT
              Solutions. I build full-stack web and mobile applications that
              solve real problems.
            </p>
            <p className="reveal-item" style={index(1)}>
              I learn best by building. I enjoy understanding how systems work
              behind the scenes, from interfaces and databases to application
              logic. My goal is to create products that are useful, scalable, and
              built for the people who use them.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-4">
            <div className="surface hover-lift reveal-item p-5" style={index(2)}>
              <p className="label">Current role</p>
              <p className="mt-2.5 text-sm font-medium text-white">
                Founder &amp; Lead Engineer, ARROZ IT Solutions
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Building{" "}
                <a
                  href="https://arrozpos.com/"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-sky-300 underline decoration-sky-400/40 underline-offset-4 hover:decoration-sky-300"
                >
                  ARROZ POS
                </a>{" "}
                for cafés, restaurants, and retail shops in Iloilo City.
              </p>
            </div>

            <div className="surface hover-lift reveal-item p-5" style={index(3)}>
              <p className="label">Based in</p>
              <p className="mt-2.5 text-sm text-white">
                Iloilo City, Philippines
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Available for remote &amp; on-site collaboration
              </p>
            </div>

            <div className="surface hover-lift reveal-item p-5" style={index(4)}>
              <p className="label">Education</p>
              <p className="mt-2.5 text-sm text-white">BS Computer Science</p>
              <p className="mt-1 text-xs text-slate-400">
                University of the Philippines Visayas, 2023–2027
              </p>
            </div>

            <div className="surface hover-lift reveal-item p-5" style={index(5)}>
              <p className="label">Status</p>
              <div className="mt-2.5 flex items-center justify-between gap-4">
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
