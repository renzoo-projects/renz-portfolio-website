import Link from "next/link";
import {
  ArrowUpRight,
  Facebook,
  Github,
  Instagram,
  Linkedin,
} from "lucide-react";
import { site } from "@/lib/site";

const navigation = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Work", href: "/#work" },
  { label: "Process", href: "/#process" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

const profiles = [
  { label: "GitHub", href: site.socials.github },
  { label: "LinkedIn", href: site.socials.linkedin },
  { label: "Facebook", href: site.socials.facebook },
  { label: "Instagram", href: site.socials.instagram },
];

const socials = [
  { label: "GitHub profile", href: site.socials.github, Icon: Github },
  { label: "LinkedIn profile", href: site.socials.linkedin, Icon: Linkedin },
  { label: "Facebook profile", href: site.socials.facebook, Icon: Facebook },
  { label: "Instagram profile", href: site.socials.instagram, Icon: Instagram },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 px-6 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl pt-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="max-w-sm text-sm leading-relaxed text-slate-300">
              <span className="text-white">
                Open to full-time roles and freelance projects.
              </span>{" "}
              The fastest way to reach me is a message on any of the links
              below.
            </p>

            {site.email ? (
              <a
                href={`mailto:${site.email}`}
                className="link-sweep mt-4 inline-flex items-center gap-2 text-sm text-sky-300"
              >
                {site.email}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ) : null}
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <p className="label">Navigation</p>
            <ul className="mt-4 space-y-1">
              {navigation.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-8 items-center text-sm text-slate-400 transition-colors hover:text-sky-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Profiles" className="lg:col-span-3">
            <p className="label">Elsewhere</p>
            <ul className="mt-4 space-y-1">
              {profiles.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group inline-flex min-h-8 items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-sky-300"
                  >
                    {item.label}
                    <ArrowUpRight
                      size={12}
                      aria-hidden="true"
                      className="text-slate-600 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 select-none overflow-hidden" aria-hidden="true">
          <span className="wordmark-clip display translate-y-[0.07em] font-bold uppercase text-white">
            Renz
            <span className="ml-[0.04em] align-super text-[0.26em] tracking-normal text-slate-500">
              ®
            </span>
          </span>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-white/10 py-5">
        <p className="label">© 2026 · Built with Next.js</p>

        <ul className="flex items-center">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={label}
                className="flex size-11 items-center justify-center text-slate-400 transition-colors hover:text-sky-300"
              >
                <Icon size={17} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#top"
          className="label flex min-h-11 items-center px-2 transition-colors hover:text-sky-300"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
