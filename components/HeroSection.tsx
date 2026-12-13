import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowDownRight, ArrowUpRight, Asterisk, MapPin } from "lucide-react";
import { BlurText } from "./BlurText";
import { featuredProjects } from "@/lib/projects";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

function FeaturedStartupCard() {
  const project = featuredProjects[0];

  return (
    <div className="surface overflow-hidden transition-colors hover:border-sky-400/40">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <span className="flex items-center gap-1.5">
          <Asterisk size={11} aria-hidden="true" className="text-sky-300" />
          <span className="label text-slate-300">Featured startup</span>
        </span>
        <span className="label text-slate-500">{project.year}</span>
      </div>

      <Link
        href={`/projects#${project.slug}`}
        className="group block p-3 pb-0"
      >
        <div className="overflow-hidden rounded-sm border border-white/10 bg-white/[0.02]">
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            priority
            placeholder="blur"
            sizes="(min-width: 1024px) 30rem, 100vw"
            className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      </Link>

      <div className="flex items-start justify-between gap-4 p-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-white">{project.title}</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">
            Offline-first POS, kitchen display &amp; AI inventory for Philippine
            businesses.
          </p>
        </div>

        {project.href ? (
          <a
            href={project.href}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`Visit ${project.title} website (opens in a new tab)`}
            className="flex size-10 shrink-0 items-center justify-center rounded border border-white/10 text-slate-300 transition-colors hover:border-sky-400/60 hover:bg-sky-400/10 hover:text-sky-300"
          >
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </div>
  );
}

function QuickMetaStrip() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="surface p-4">
        <p className="label text-slate-500">Current role</p>
        <p className="mt-1.5 text-sm font-medium text-white">Founder &amp; Lead Engineer</p>
        <a
          href="https://arrozpos.com/"
          target="_blank"
          rel="noreferrer noopener"
          className="mt-0.5 inline-flex items-center gap-1 text-xs text-slate-400 transition-colors hover:text-sky-300"
        >
          ARROZ IT Solutions
          <ArrowUpRight size={12} aria-hidden="true" />
        </a>
      </div>

      <a
        href="#contact"
        className="surface group flex flex-col justify-between p-4 transition-colors hover:border-sky-400/40"
      >
        <div className="flex items-center justify-between gap-2">
          <p className="label text-slate-500">Availability</p>
          <ArrowUpRight
            size={13}
            aria-hidden="true"
            className="text-slate-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-300"
          />
        </div>
        <div className="mt-1.5">
          <p className="text-sm font-medium text-sky-300">Open to work</p>
          <p className="mt-0.5 text-xs text-slate-400">
            Roles &amp; collaborations
          </p>
        </div>
      </a>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative isolate px-6 pb-16 pt-28 sm:px-10 sm:pb-20 sm:pt-32 lg:px-16 lg:pb-24 lg:pt-36">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-14 -z-10 select-none overflow-hidden text-center"
      >
        <span className="watermark display block text-[20vw] font-bold uppercase leading-[0.82] text-white/[0.03]">
          Renz
        </span>
      </span>

      <div className="mx-auto max-w-6xl">
        {/* Top meta bar aligned to the 1152px frame */}
        <div className="fade-in flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-sky-300">
              <span
                aria-hidden="true"
                className="size-1.5 animate-pulse rounded-full bg-sky-300 motion-reduce:animate-none"
              />
              Open to work
            </span>
            <span className="label text-slate-400">
              Founder &amp; Lead Engineer · ARROZ IT Solutions
            </span>
          </div>

          <p className="label flex items-center gap-1.5 text-slate-400">
            <MapPin size={12} aria-hidden="true" className="text-sky-300" />
            Iloilo City, Philippines
          </p>
        </div>

        {/* Main 12-column editorial composition */}
        <div className="mt-12 grid items-center gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h1 className="display text-[clamp(2.75rem,7.2vw,6rem)] font-bold uppercase leading-[0.92] text-white">
              <span className="blur-in block" style={delay(60)}>
                Renz Rendel
              </span>
              <span className="blur-in block" style={delay(180)}>
                De Arroz
              </span>
            </h1>

            <BlurText
              as="p"
              text="I build reliable systems and intuitive interfaces."
              mutedFrom={4}
              delay={420}
              className="display mt-6 max-w-xl text-[clamp(1.35rem,2.4vw,2rem)] font-semibold leading-snug text-white"
            />

            <p
              className="fade-in mt-4 max-w-lg text-sm leading-relaxed text-slate-400 sm:text-base"
              style={delay(560)}
            >
              Founder &amp; Lead Engineer of{" "}
              <a
                href="https://arrozpos.com/"
                target="_blank"
                rel="noreferrer noopener"
                className="text-slate-200 underline decoration-white/25 underline-offset-4 transition-colors hover:text-sky-300 hover:decoration-sky-300/60"
              >
                ARROZ IT Solutions
              </a>
              , building offline-first POS software, full-stack web apps, and
              mobile tools designed to hold up in daily use.
            </p>

            <div
              className="fade-in mt-8 flex flex-wrap items-center gap-3"
              style={delay(700)}
            >
              <a
                href="#work"
                className="group inline-flex min-h-11 items-center gap-2.5 bg-sky-400 px-5 text-xs font-semibold uppercase tracking-[0.14em] text-black transition-colors hover:bg-sky-300"
              >
                Selected work
                <ArrowDownRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </a>

              <a
                href="https://arrozpos.com/"
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex min-h-11 items-center gap-2 border border-white/15 bg-white/[0.03] px-5 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:border-sky-400/50 hover:text-sky-300"
              >
                ARROZ POS
                <ArrowUpRight
                  size={14}
                  aria-hidden="true"
                  className="text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-300"
                />
                <span className="sr-only">(opens in a new tab)</span>
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-11 items-center px-3 text-xs uppercase tracking-[0.14em] text-slate-400 transition-colors hover:text-white"
              >
                Get in touch
              </a>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-5">
            <div className="drift-in" style={delay(520)}>
              <FeaturedStartupCard />
            </div>
            <div className="drift-in" style={delay(660)}>
              <QuickMetaStrip />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
