import { Facebook, Github, Instagram, Linkedin } from "lucide-react";
import { site } from "@/lib/site";

const socials = [
  { label: "GitHub profile", href: site.socials.github, Icon: Github },
  { label: "LinkedIn profile", href: site.socials.linkedin, Icon: Linkedin },
  { label: "Facebook profile", href: site.socials.facebook, Icon: Facebook },
  { label: "Instagram profile", href: site.socials.instagram, Icon: Instagram },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 px-6 py-10 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-medium tracking-tight text-white">
          Renz De Arroz <span className="text-slate-500">®</span>
        </p>

        <p className="label">© 2026 · Built with Next.js</p>

        <div className="flex items-center gap-1">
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
            className="label ml-3 flex min-h-11 items-center px-2 transition-colors hover:text-sky-300"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
