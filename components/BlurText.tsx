"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

type BlurTextProps = {
  text: string;
  as?: "p" | "h2" | "h3" | "div";
  className?: string;
  delay?: number;
  /** Word index from which the text switches to the muted display tone. */
  mutedFrom?: number;
  threshold?: number;
};

/**
 * Splits a headline into words and sharpens them one by one as the block
 * enters the viewport. The visible copy is `aria-hidden`; a single
 * screen-reader sentence carries the real text so assistive tech never reads
 * word fragments.
 */
export function BlurText({
  text,
  as = "p",
  className,
  delay,
  mutedFrom,
  threshold = 0.2,
}: BlurTextProps) {
  const Tag = as;
  const ref = useRef<HTMLSpanElement>(null);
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
      { threshold, rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const words = text.split(" ");

  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <span
        ref={ref}
        aria-hidden="true"
        className={`blur-group${visible ? " is-visible" : ""}`}
        style={delay ? ({ "--delay": `${delay}ms` } as CSSProperties) : undefined}
      >
        {words.map((word, i) => (
          <span key={`${word}-${i}`}>
            <span
              className={`blur-word${
                mutedFrom !== undefined && i >= mutedFrom
                  ? " text-slate-500"
                  : ""
              }`}
              style={{ "--i": i } as CSSProperties}
            >
              {word}
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </Tag>
  );
}
