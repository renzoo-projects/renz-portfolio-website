/**
 * Fixed hairline grid behind the page. It shares the sections' gutters and
 * max width, so its four columns land exactly on the 12-column layout's
 * quarter lines (the label rail is the first quarter).
 */
export function PageFrame() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 hidden px-16 lg:block"
    >
      <div className="relative mx-auto h-full max-w-6xl">
        <div className="frame-grid absolute inset-0 border-r border-white/5" />
        <div className="frame-ticks absolute inset-x-0 top-24 h-[70vh] opacity-60" />
      </div>
    </div>
  );
}
