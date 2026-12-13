import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { Magnetic } from "./Magnetic";
import { Reveal } from "./Reveal";
import { TagPill } from "./TagPill";
import { site } from "@/lib/site";

type Cell = {
  label: string;
  value: string;
  href: string;
  external?: boolean;
};

const shorten = (url: string) =>
  url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");

const cells: Cell[] = [
  ...(site.email
    ? [{ label: "Email", value: site.email, href: `mailto:${site.email}` }]
    : []),
  {
    label: "GitHub",
    value: shorten(site.socials.github),
    href: site.socials.github,
    external: true,
  },
  {
    label: "LinkedIn",
    value: shorten(site.socials.linkedin),
    href: site.socials.linkedin,
    external: true,
  },
  {
    label: "Facebook",
    value: shorten(site.socials.facebook),
    href: site.socials.facebook,
    external: true,
  },
  {
    label: "Instagram",
    value: shorten(site.socials.instagram),
    href: site.socials.instagram,
    external: true,
  },
  {
    label: "Résumé",
    value: "resume.pdf",
    href: "/resume.pdf",
    external: true,
  },
];

const index = (i: number) => ({ "--i": i }) as CSSProperties;

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-20 border-t border-white/10 px-6 py-20 sm:px-10 sm:py-28 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-3 lg:pt-3">
            <TagPill>Contact</TagPill>
          </div>

          <div className="lg:col-span-9">
          <h2 className="display text-[clamp(2rem,5vw,4rem)] font-bold uppercase">
            <span className="text-white">Let&apos;s work </span>
            <span className="text-slate-500">together</span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-400">
            Open to software engineering roles, freelance builds, and product
            collaborations. The quickest way to reach me is through any of the
            links below.
          </p>
          </div>
        </Reveal>

        <Reveal variant="group" className="mt-12">
          <ul className="grid grid-cols-1 border-t border-white/10 sm:grid-cols-2 lg:grid-cols-5">
            {cells.map((cell, i) => (
              <li
                key={cell.label}
                className="reveal-item flex border-b border-white/10 sm:border-r"
                style={index(i)}
              >
                <a
                  href={cell.href}
                  {...(cell.external
                    ? { target: "_blank", rel: "noreferrer noopener" }
                    : {})}
                  className="group flex min-h-24 flex-1 flex-col justify-between p-5 transition-colors hover:bg-white/[0.03] hover:text-sky-300"
                >
                  <span className="label flex items-center justify-between gap-2">
                    {cell.label}
                    <Magnetic strength={4}>
                      <ArrowUpRight
                        size={13}
                        aria-hidden="true"
                        className="shrink-0 text-slate-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-300"
                      />
                    </Magnetic>
                  </span>
                  <span className="mt-6 line-clamp-2 text-xs break-words text-slate-300 transition-colors group-hover:text-sky-300">
                    {cell.value}
                  </span>
                  {cell.external ? (
                    <span className="sr-only"> (opens in a new tab)</span>
                  ) : null}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
