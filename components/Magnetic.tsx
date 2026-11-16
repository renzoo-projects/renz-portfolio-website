"use client";

import { useRef } from "react";
import type { PointerEvent, ReactNode } from "react";

type MagneticProps = {
  children: ReactNode;
  strength?: number;
  className?: string;
};

/** Pulls its child a few pixels toward the pointer. Transform-only, no layout. */
export function Magnetic({
  children,
  strength = 6,
  className,
}: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);

  const handleMove = (event: PointerEvent<HTMLSpanElement>) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const y = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    el.style.transform = `translate(${(x * strength).toFixed(2)}px, ${(
      y * strength
    ).toFixed(2)}px)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "";
  };

  return (
    <span
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`inline-flex transition-transform duration-300 ease-out${
        className ? ` ${className}` : ""
      }`}
    >
      {children}
    </span>
  );
}
