"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Menu,
  X,
} from "lucide-react";
import { site } from "@/lib/site";

type Section = { label: string; id: string };

const sections: readonly Section[] = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Work", id: "work" },
  { label: "Contact", id: "contact" },
];

const archive = { label: "Archive", href: "/projects" } as const;

const socials = [
  { label: "GitHub profile", href: site.socials.github, Icon: Github },
  { label: "LinkedIn profile", href: site.socials.linkedin, Icon: Linkedin },
  { label: "Facebook profile", href: site.socials.facebook, Icon: Facebook },
  { label: "Instagram profile", href: site.socials.instagram, Icon: Instagram },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeSection, setActiveSection] = useState<string>(
    isHome ? sections[0].id : "",
  );
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isHome) {
      setActiveSection("");
      return;
    }

    const handleScroll = () => {
      const marker = window.innerHeight * 0.35;
      let nextSection: string = sections[0].id;

      for (const item of sections) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= marker) nextSection = item.id;
      }

      setActiveSection(nextSection);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [isHome]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && (document.activeElement === first || document.activeElement === panelRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    panelRef.current?.focus();

    const desktop = window.matchMedia("(min-width: 1024px)");
    const handleDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", handleDesktop);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      desktop.removeEventListener("change", handleDesktop);
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const hrefFor = (section: Section) =>
    isHome ? `#${section.id}` : `/#${section.id}`;

  const archiveActive = pathname.startsWith(archive.href);

  // Drawer order keeps Archive next to Work. The bar itself only walks the
  // four scroll sections so the active underline moves one step at a time.
  const menuItems = [
    ...sections.slice(0, 3).map((section) => ({
      label: section.label,
      href: hrefFor(section),
      active: activeSection === section.id,
      current: "location" as const,
    })),
    {
      label: archive.label,
      href: archive.href,
      active: archiveActive,
      current: "page" as const,
    },
    ...sections.slice(3).map((section) => ({
      label: section.label,
      href: hrefFor(section),
      active: activeSection === section.id,
      current: "location" as const,
    })),
  ];

  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-sky-300 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black">
        <div className="px-6 sm:px-10 lg:px-16">
          {/* Same 1152px frame as the sections; 1fr columns keep the links
              optically centred no matter how long the name gets. */}
          <div className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto_1fr] items-center">
            <Link
              href="/"
              className="justify-self-start whitespace-nowrap text-sm font-medium tracking-tight text-white"
            >
              {site.name} <span className="text-slate-400">®</span>
            </Link>

            <nav aria-label="Sections" className="hidden justify-self-center lg:block">
              <ul className="flex items-center gap-8">
                {sections.map((section) => {
                  const active = activeSection === section.id;

                  return (
                    <li key={section.id}>
                      <Link
                        href={hrefFor(section)}
                        aria-current={active ? "location" : undefined}
                        className={`label relative py-2 transition-colors ${
                          active
                            ? "text-sky-300"
                            : "link-sweep text-slate-400 hover:text-white"
                        }`}
                      >
                        {section.label}
                        {active ? (
                          <span className="absolute inset-x-0 -bottom-px h-px bg-sky-300" />
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="col-start-3 flex items-center justify-self-end gap-3">
              <Link
                href={archive.href}
                aria-current={archiveActive ? "page" : undefined}
                className={`label relative hidden py-2 transition-colors lg:inline-flex ${
                  archiveActive
                    ? "text-sky-300"
                    : "link-sweep text-slate-400 hover:text-white"
                }`}
              >
                {archive.label}
                {archiveActive ? (
                  <span className="absolute inset-x-0 -bottom-px h-px bg-sky-300" />
                ) : null}
              </Link>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer noopener"
                className="hidden min-h-11 items-center gap-2 rounded-full border border-sky-400/40 px-4 text-xs text-sky-300 transition-colors hover:border-sky-400 hover:bg-sky-400/10 sm:inline-flex"
              >
                Résumé
                <ArrowUpRight size={14} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>

              <button
                ref={triggerRef}
                type="button"
                onClick={() => (open ? closeMenu() : setOpen(true))}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label="Toggle menu"
                className="flex size-11 items-center justify-center text-white transition-colors hover:text-sky-300 lg:hidden"
              >
                {open ? (
                  <X size={20} aria-hidden="true" />
                ) : (
                  <Menu size={20} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="nav-progress absolute inset-x-0 bottom-0 h-px bg-sky-300/70"
        />
      </header>

      {open ? (
        <div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          tabIndex={-1}
          className="fixed inset-0 z-40 flex flex-col justify-between bg-black px-6 pb-10 pt-24 outline-none lg:hidden"
        >
          <ul>
            {menuItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={item.active ? item.current : undefined}
                  className="flex items-center justify-between border-b border-white/10 py-4 text-3xl font-medium tracking-tight text-white transition-colors hover:text-sky-300"
                >
                  {item.label}
                  <ArrowUpRight size={20} aria-hidden="true" className="text-slate-500" />
                </Link>
              </li>
            ))}
          </ul>

          <ul className="flex items-center gap-2">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="flex size-11 items-center justify-center text-slate-400 transition-colors hover:text-sky-300"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </>
  );
}
