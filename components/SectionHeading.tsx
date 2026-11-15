import type { ReactNode } from "react";
import { TagPill } from "./TagPill";

type SectionHeadingProps = {
  label: string;
  title: ReactNode;
  count?: number;
  description?: string;
  className?: string;
};

export function SectionHeading({
  label,
  title,
  count,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <header className={className}>
      <TagPill>{label}</TagPill>

      <h2 className="display mt-6 text-[clamp(1.6rem,3.2vw,2.75rem)] font-semibold text-white">
        {title}
        {count !== undefined ? (
          <span className="ml-2 align-super font-sans text-xs font-normal tracking-widest text-slate-500">
            ({String(count).padStart(2, "0")})
          </span>
        ) : null}
      </h2>

      {description ? (
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-400">
          {description}
        </p>
      ) : null}
    </header>
  );
}
