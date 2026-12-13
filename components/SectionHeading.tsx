import type { CSSProperties, ReactNode } from "react";
import { Reveal } from "./Reveal";
import { TagPill } from "./TagPill";

type SectionHeadingProps = {
  label: string;
  title: ReactNode;
  count?: number;
  description?: string;
  className?: string;
};

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function SectionHeading({
  label,
  title,
  count,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={`grid gap-6 lg:grid-cols-12 lg:gap-x-10${
        className ? ` ${className}` : ""
      }`}
    >
      <div className="lg:col-span-3 lg:pt-2">
        <TagPill>{label}</TagPill>
      </div>

      <div className="lg:col-span-9">
      <h2 className="display text-[clamp(1.6rem,3.2vw,2.75rem)] font-semibold text-white">
        {title}
        {count !== undefined ? (
          <span className="ml-2 align-super font-sans text-xs font-normal tracking-widest text-slate-400">
            (
            <span className="digit">
              <span className="digit-inner" style={delay(240)}>
                {String(count).padStart(2, "0")}
              </span>
            </span>
            )
          </span>
        ) : null}
      </h2>

      {description ? (
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-400">
          {description}
        </p>
      ) : null}
      </div>
    </Reveal>
  );
}
