"use client";
import { useEffect, useRef, useState } from "react";

export type Shot = { src: string | null; label: string; pack: string; color: string };

const SPEED = 0.035; // px per ms, about 35px a second
const COPIES = 3; // enough repeats that the loop never hits the end of the track, even on wide screens

export function Gallery({
  shots,
  filters,
  labels,
}: {
  shots: Shot[];
  /** [value, label] pairs; omit to hide the filter row. */
  filters?: [string, string][];
  labels: { prev: string; next: string; view: string; pause: string; play: string };
}) {
  const [filter, setFilter] = useState("all");
  const [playing, setPlaying] = useState(true);
  const track = useRef<HTMLDivElement>(null);
  const holdUntil = useRef(0); // auto-scroll waits while the visitor hovers, touches or uses the arrows
  const shown = filter === "all" ? shots : shots.filter((s) => s.pack === filter);
  const hold = (ms: number) => (holdUntil.current = performance.now() + ms);
  const scroll = (dir: 1 | -1) => {
    hold(1500);
    track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: "smooth" });
  };

  useEffect(() => {
    const el = track.current;
    if (!el || !playing || shown.length === 0 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let last = 0;
    let pos = el.scrollLeft;
    const tick = (t: number) => {
      const dt = Math.min(t - (last || t), 50); // a background tab resumes without a jump
      last = t;
      // The visitor may have swiped: follow them instead of snapping back.
      if (t < holdUntil.current || Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft;
      else {
        const first = el.children[0] as HTMLElement;
        const period = (el.children[shown.length] as HTMLElement).offsetLeft - first.offsetLeft;
        pos += dt * SPEED;
        if (pos >= period) pos -= period; // jump back one copy: looks identical, loops forever
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, shown.length, filter]);

  return (
    <div>
      {filters && (
        <div className="no-scrollbar mb-6 flex gap-2 overflow-x-auto px-5 md:mb-8 md:justify-end md:px-12">
          {filters.map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              onClick={() => {
                setFilter(value);
                track.current?.scrollTo({ left: 0 });
              }}
              className={`shrink-0 rounded-full px-4 py-2 text-sm transition-colors ${filter === value ? "bg-cocoa text-cream" : "bg-card text-cocoa hover:bg-line"}`}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      <div
        ref={track}
        className="no-scrollbar flex gap-3 overflow-x-auto px-5 md:gap-5 md:px-12"
        onPointerEnter={(e) => e.pointerType === "mouse" && (holdUntil.current = Infinity)}
        onPointerLeave={(e) => e.pointerType === "mouse" && (holdUntil.current = 0)}
        onTouchStart={() => (holdUntil.current = Infinity)}
        onTouchEnd={() => hold(2500)}
        onWheel={() => hold(2500)}
      >
        {Array.from({ length: COPIES }, (_, copy) =>
          shown.map((s, i) => (
            <figure
              key={`${copy}-${s.src ?? s.label}-${i}`}
              aria-hidden={copy > 0 || undefined}
              data-cursor={labels.view}
              className="relative h-[260px] w-[200px] shrink-0 overflow-hidden rounded-[20px] md:h-[380px] md:w-[300px] md:rounded-[28px]"
              style={{ backgroundColor: s.color }}
            >
              {s.src && <img src={s.src} alt={copy > 0 ? "" : s.label} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]" />}
              <figcaption className="glass absolute bottom-3 left-3 rounded-full px-3 py-1.5 text-xs font-medium text-cocoa">{s.label}</figcaption>
            </figure>
          )),
        )}
      </div>

      <div className="mt-5 flex justify-end gap-2 px-5 md:mt-6 md:px-12">
        <button
          type="button"
          aria-label={playing ? labels.pause : labels.play}
          onClick={() => setPlaying((p) => !p)}
          className="grid size-11 place-items-center rounded-full bg-card text-sm text-cocoa shadow-sm transition-colors hover:bg-cocoa hover:text-cream"
        >
          {playing ? "❚❚" : "▶"}
        </button>
        {([-1, 1] as const).map((d) => (
          <button
            key={d}
            type="button"
            aria-label={d < 0 ? labels.prev : labels.next}
            onClick={() => scroll(d)}
            className="hidden size-11 place-items-center rounded-full bg-card text-cocoa shadow-sm transition-colors hover:bg-cocoa hover:text-cream md:grid"
          >
            {d < 0 ? "←" : "→"}
          </button>
        ))}
      </div>
    </div>
  );
}
