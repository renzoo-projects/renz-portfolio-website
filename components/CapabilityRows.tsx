import type { CSSProperties } from "react";
import Image from "next/image";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { projects } from "@/lib/projects";

const index = (i: number) => ({ "--i": i }) as CSSProperties;

const projectBySlug = (slug: string) => {
  const project = projects.find((item) => item.slug === slug);
  if (!project) throw new Error(`Unknown project slug: ${slug}`);
  return project;
};

const capabilities = [
  {
    number: "001",
    title: "Full-stack web",
    description:
      "Server-rendered interfaces, APIs, and databases that stay in sync — the whole path from a form to a row.",
    items: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL"],
    project: projectBySlug("cogssy"),
  },
  {
    number: "002",
    title: "Mobile apps",
    description:
      "Touch-first apps for field work, backed by real-time data and built to keep working when the signal drops.",
    items: ["Flutter", "Dart", "Firebase"],
    project: projectBySlug("pondstat"),
  },
  {
    number: "003",
    title: "Systems & tooling",
    description:
      "Offline-first storage, automated tests, and deploys that don't surprise you the morning after.",
    items: ["Tauri", "SQLite", "Docker", "Playwright", "WebAssembly"],
    project: projectBySlug("point-of-sale-system"),
  },
];

export function CapabilityRows() {
  return (
    <section
      id="services"
      className="relative scroll-mt-20 border-t border-white/10 px-6 py-20 sm:px-10 sm:py-28 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="What I do"
          count={capabilities.length}
          title={
            <>
              Built to work
              <span className="text-slate-500"> in production</span>
            </>
          }
        />

        <Reveal variant="group" className="mt-12">
          <ul>
            {capabilities.map((capability, i) => (
              <li
                key={capability.number}
                className="reveal-item group border-t border-white/10 last:border-b"
                style={index(i)}
              >
                <article className="grid items-start gap-6 py-10 lg:grid-cols-12 lg:gap-10">
                  <p className="label lg:col-span-2 lg:pt-2 group-hover:text-sky-300">
                    {capability.number}
                  </p>

                  <div className="lg:col-span-5">
                    <h3 className="display text-[clamp(1.5rem,3vw,2.4rem)] font-semibold uppercase text-white transition-colors group-hover:text-sky-300">
                      {capability.title}
                    </h3>

                    <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
                      {capability.description}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {capability.items.map((item) => (
                        <li
                          key={item}
                          className="rounded border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-slate-300"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="parallax overflow-hidden rounded border border-white/10 lg:col-span-5">
                    <Image
                      src={capability.project.image}
                      alt={`${capability.project.title} screenshot`}
                      placeholder="blur"
                      sizes="(min-width: 1024px) 30rem, 100vw"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
