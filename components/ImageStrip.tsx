"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Asterisk } from "lucide-react";
import type { Project } from "@/lib/projects";

type ImageStripProps = {
  items: Project[];
};

/**
 * Full-bleed row of project screenshots that drifts horizontally as the
 * section crosses the viewport. Under reduced motion the drift is skipped and
 * the row stays swipeable, so no image becomes unreachable.
 */
export function ImageStrip({ items }: ImageStripProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const overflow = track.scrollWidth - section.clientWidth;
      if (overflow <= 0) {
        track.style.transform = "";
        return;
      }

      const viewport = window.innerHeight;
      const rect = section.getBoundingClientRect();
      const progress = (viewport - rect.top) / (viewport + rect.height);
      const clamped = Math.min(1, Math.max(0, progress));

      track.style.transform = `translate3d(${Math.round(
        -clamped * overflow,
      )}px, 0, 0)`;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="strip-heading"
      className="strip-scroll relative border-t border-white/10 py-14 sm:py-16"
    >
      <h2 id="strip-heading" className="sr-only">
        Recent project screenshots
      </h2>

      <div
        ref={trackRef}
        className="strip-track items-start gap-4 px-6 sm:px-10 lg:px-16"
      >
        {items.map((project, i) => (
          <Link
            key={project.slug}
            href={`/projects#${project.slug}`}
            className={`group block w-[clamp(13rem,24vw,26rem)] shrink-0${
              i % 2 === 1 ? " mt-10" : ""
            }`}
          >
            <div className="parallax overflow-hidden rounded border border-white/10">
              <Image
                src={project.image}
                alt={`${project.title} screenshot`}
                placeholder="blur"
                sizes="(min-width: 1024px) 26rem, 60vw"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <span className="mt-3 flex items-center gap-2">
              <Asterisk
                size={11}
                aria-hidden="true"
                className="shrink-0 text-sky-300"
              />
              <span className="label truncate text-slate-300">
                {project.title}
              </span>
              <span className="label ml-auto shrink-0 text-slate-500">
                /{project.tags[0]}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
