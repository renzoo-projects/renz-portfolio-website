import { ArrowUpRight } from "lucide-react";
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

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-20 border-t border-white/10 px-6 py-20 sm:px-10 sm:py-28 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <TagPill>Contact</TagPill>

        <h2 className="display mt-6 text-[clamp(2rem,5vw,4rem)] font-bold uppercase">
          <span className="text-white">Let&apos;s work </span>
          <span className="text-slate-500">together</span>
        </h2>

        <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-400">
          Open to full-time roles and freelance projects. The quickest way to
          reach me is a message on any of the links below.
        </p>

        <ul className="mt-12 grid grid-cols-1 border-t border-white/10 sm:grid-cols-2 lg:grid-cols-5">
          {cells.map((cell) => (
            <li
              key={cell.label}
              className="flex border-b border-white/10 sm:border-r"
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
                  <ArrowUpRight
                    size={13}
                    aria-hidden="true"
                    className="shrink-0 text-slate-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-300"
                  />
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
      </div>
    </section>
  );
}
