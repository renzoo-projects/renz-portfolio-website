import type { CSSProperties } from "react";
import { Bot, FlaskConical } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { toolkit, toolGroups, type Tool } from "@/lib/toolkit";

const index = (i: number) => ({ "--i": i }) as CSSProperties;

/** Black brand marks disappear on black, so lift anything too dark to slate. */
const brandColor = (hex: string) => {
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  const lightness = (r * 299 + g * 587 + b * 114) / 1000;
  return lightness < 70 ? "#e2e8f0" : `#${hex}`;
};

function ToolCard({ tool, position }: { tool: Tool; position: number }) {
  return (
    <li
      className={`surface reveal-item group flex gap-3 p-4 transition-colors hover:border-sky-400/40 sm:gap-4 sm:p-5 ${
        position % 2 === 0 ? "bg-white/[0.02]" : "bg-white/[0.05]"
      }`}
      style={index(position)}
    >
      <div className="grid size-10 shrink-0 place-items-center rounded border border-white/10 bg-black/30 sm:size-11">
        {tool.icon ? (
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="size-5 sm:size-6"
            style={{ color: brandColor(tool.icon.hex) }}
          >
            <path d={tool.icon.path} />
          </svg>
        ) : tool.name === "Playwright" ? (
          <FlaskConical
            size={22}
            aria-hidden="true"
            className="text-sky-300"
          />
        ) : (
          <Bot size={22} aria-hidden="true" className="text-sky-300" />
        )}
      </div>

      <div className="min-w-0">
        <h3 className="text-sm font-medium text-white transition-colors group-hover:text-sky-300">
          {tool.name}
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
          {tool.description}
        </p>
      </div>
    </li>
  );
}

export function ToolkitGrid() {
  return (
    <section
      id="tools"
      className="relative scroll-mt-20 border-t border-white/10 px-6 py-20 sm:px-10 sm:py-28 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="What I work with"
          count={toolkit.length}
          title={
            <>
              Tools I reach for
              <span className="text-slate-500"> to build and ship</span>
            </>
          }
        />

        <div className="mt-12 space-y-12">
          {toolGroups.map((group) => (
            <section
              key={group.id}
              aria-labelledby={`${group.id}-heading`}
            >
              <Reveal>
                <div className="flex items-baseline justify-between border-b border-white/10 pb-3">
                  <h3 id={`${group.id}-heading`} className="label text-white">
                    {group.label}
                  </h3>
                  <span className="label">
                    ({String(group.tools.length).padStart(2, "0")})
                  </span>
                </div>
              </Reveal>

              <Reveal variant="group" className="mt-5">
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
                  {group.tools.map((tool, i) => (
                    <ToolCard key={tool.name} tool={tool} position={i} />
                  ))}
                </ul>
              </Reveal>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
