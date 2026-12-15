export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="mx-auto max-w-site px-4 pb-20 pt-28 sm:px-6">
      <span className="sr-only">Loading</span>
      <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className={`animate-pulse rounded-tile border border-line bg-surface ${i === 0 ? "h-80 md:col-span-2 lg:row-span-2 lg:h-auto" : "h-40"} ${i === 1 ? "md:col-span-2" : ""}`}
          />
        ))}
      </div>
    </div>
  );
}
