"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, [role='button'], input, textarea, select, label";

export function CursorFollower() {
  const glowRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    const dot = dotRef.current;
    if (!glow || !dot) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let dotX = 0;
    let dotY = 0;
    let scale = 1;
    let targetScale = 1;
    let shown = false;

    const tick = () => {
      dotX += (pointerX - dotX) * 0.22;
      dotY += (pointerY - dotY) * 0.22;
      scale += (targetScale - scale) * 0.16;

      glow.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      dot.style.transform = `translate3d(${dotX.toFixed(2)}px, ${dotY.toFixed(2)}px, 0) translate(-50%, -50%)`;

      const settled =
        Math.abs(pointerX - dotX) < 0.4 &&
        Math.abs(pointerY - dotY) < 0.4 &&
        Math.abs(targetScale - scale) < 0.004;

      frame = settled ? 0 : requestAnimationFrame(tick);
    };

    const kick = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const handleMove = (event: MouseEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;

      if (!shown) {
        shown = true;
        dotX = pointerX;
        dotY = pointerY;
        glow.style.opacity = "0.6";
        dot.style.opacity = "1";
      }

      kick();
    };

    const handleOver = (event: MouseEvent) => {
      const target = event.target as Element | null;
      targetScale = target?.closest(INTERACTIVE) ? 1.55 : 1;
      dot.style.backgroundColor = target?.closest(INTERACTIVE)
        ? "var(--color-sky-200)"
        : "var(--color-sky-300)";
      kick();
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mouseover", handleOver, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
    };
  }, []);

  return (
    <>
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 -z-10 hidden h-[34rem] w-[34rem] rounded-full opacity-0 will-change-transform md:block"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.16) 0%, rgba(14,165,233,0.08) 45%, transparent 75%)",
        }}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[70] hidden size-1.5 rounded-full bg-sky-300 opacity-0 will-change-transform md:block"
      />
    </>
  );
}
