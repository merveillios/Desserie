"use client";
import { useRef, useState } from "react";

export type Shot = { src: string | null; label: string; pack: string; color: string };

export function Gallery({
  shots,
  filters,
  labels,
}: {
  shots: Shot[];
  /** [value, label] pairs; omit to hide the filter row. */
  filters?: [string, string][];
  labels: { prev: string; next: string; view: string };
}) {
  const [filter, setFilter] = useState("all");
  const track = useRef<HTMLDivElement>(null);
  const shown = filter === "all" ? shots : shots.filter((s) => s.pack === filter);
  const scroll = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <div>
      {filters && (
        <div className="mb-8 flex flex-wrap gap-2 px-5 md:justify-end md:px-12">
          {filters.map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              onClick={() => {
                setFilter(value);
                track.current?.scrollTo({ left: 0 });
              }}
              className={`rounded-full px-4 py-2 text-sm transition-colors ${filter === value ? "bg-cocoa text-cream" : "bg-card text-cocoa hover:bg-line"}`}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      <div ref={track} className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 md:gap-6 md:scroll-px-12 md:px-12">
        {shown.map((s, i) => (
          <figure
            key={s.src ?? `${s.label}-${i}`}
            data-cursor={labels.view}
            className="relative h-[340px] w-[260px] shrink-0 snap-start overflow-hidden rounded-[24px] md:h-[540px] md:w-[420px] md:rounded-[32px]"
            style={{ backgroundColor: s.color }}
          >
            {s.src && <img src={s.src} alt={s.label} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]" />}
            <figcaption className="glass absolute bottom-4 left-4 rounded-full px-3.5 py-2 text-xs font-medium text-cocoa">{s.label}</figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-6 flex justify-end gap-2 px-5 md:px-12">
        {([-1, 1] as const).map((d) => (
          <button
            key={d}
            type="button"
            aria-label={d < 0 ? labels.prev : labels.next}
            onClick={() => scroll(d)}
            className="grid size-11 place-items-center rounded-full bg-card text-cocoa shadow-sm transition-colors hover:bg-cocoa hover:text-cream"
          >
            {d < 0 ? "←" : "→"}
          </button>
        ))}
      </div>
    </div>
  );
}
