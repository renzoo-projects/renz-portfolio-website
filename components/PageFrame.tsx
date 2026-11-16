export function PageFrame() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 hidden lg:block"
    >
      <div className="frame-grid absolute inset-y-0 left-1/2 w-full max-w-6xl -translate-x-1/2" />
      {/* Same horizontal box as the grid so the marks land on its columns. */}
      <div className="frame-ticks absolute left-1/2 top-24 h-[70vh] w-full max-w-6xl -translate-x-1/2 opacity-60" />
    </div>
  );
}
