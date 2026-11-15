import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";

type WorkCardProps = {
  project: Project;
  index: number;
  layout?: "wide" | "grid";
  priority?: boolean;
};

export function WorkCard({
  project,
  index,
  layout = "grid",
  priority,
}: WorkCardProps) {
  const wide = layout === "wide";

  return (
    <article className="surface group relative overflow-hidden transition-colors hover:border-sky-400/40">
      <div className="relative">
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          placeholder="blur"
          priority={priority}
          sizes={
            wide
              ? "(min-width: 1024px) 72rem, 100vw"
              : "(min-width: 1024px) 36rem, 100vw"
          }
          className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${
            wide ? "aspect-[21/9]" : "aspect-[16/10]"
          }`}
        />
        <span
          aria-hidden="true"
          className="label absolute left-4 top-4 rounded-full bg-black/70 px-2 py-1 text-sky-300 backdrop-blur"
        >
          {String(index).padStart(2, "0")}
        </span>
      </div>

      <div className={wide ? "p-6 sm:flex sm:items-start sm:gap-10" : "p-5"}>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-base font-medium text-white">
              {project.title}
              {project.href ? (
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="ml-1.5 inline-block align-baseline text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              ) : null}
            </h3>
            <span className="label shrink-0">{project.year}</span>
          </div>

          <p
            className={`mt-3 text-sm leading-relaxed text-slate-400 ${
              wide ? "" : "line-clamp-3"
            }`}
          >
            {project.description}
          </p>
        </div>

        <ul
          className={`flex flex-wrap gap-2 ${
            wide ? "mt-5 sm:mt-1 sm:max-w-[18rem] sm:justify-end" : "mt-4"
          }`}
        >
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

      {project.href ? (
        <Link
          href={project.href}
          target="_blank"
          rel="noreferrer noopener"
          className="absolute inset-0"
        >
          <span className="sr-only">
            Visit {project.title} (opens in a new tab)
          </span>
        </Link>
      ) : null}
    </article>
  );
}
