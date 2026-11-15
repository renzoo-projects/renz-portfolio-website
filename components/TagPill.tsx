import type { ReactNode } from "react";
import { Asterisk } from "lucide-react";

type TagPillProps = {
  children: ReactNode;
  className?: string;
};

export function TagPill({ children, className }: TagPillProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5${
        className ? ` ${className}` : ""
      }`}
    >
      <Asterisk size={11} aria-hidden="true" className="text-sky-300" />
      <span className="label">{children}</span>
    </span>
  );
}
