"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  threshold?: number;
  id?: string;
  variant?: "self" | "group";
};

/**
 * Fades and lifts its children into view once. The hidden state lives behind
 * the `js` class on <html>, so content stays visible without JavaScript and
 * under `prefers-reduced-motion: reduce`.
 *
 * `variant="group"` hides the `.reveal-item` descendants instead of the
 * container, which is what you want for staggered lists.
 */
export function Reveal({
  children,
  className,
  delay,
  threshold = 0.08,
  id,
  variant = "self",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      id={id}
      className={`${variant === "group" ? "reveal-group" : "reveal"}${
        visible ? " is-visible" : ""
      }${className ? ` ${className}` : ""}`}
      style={delay ? ({ "--delay": `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}
