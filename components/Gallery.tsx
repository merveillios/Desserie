"use client";
import { InfiniteSlider } from "./InfiniteSlider";

export type Shot = { src: string | null; label: string; pack: string; color: string };

export function Gallery({ shots, view }: { shots: Shot[]; view: string }) {
  // A short set (one pack) is doubled so one loop is wider than the screen and never shows a gap.
  const items = shots.length < 8 ? [...shots, ...shots] : shots;
  return (
    <InfiniteSlider gap={20} duration={items.length * 5} durationOnHover={items.length * 14} className="[mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
      {items.map((s, i) => (
        <figure
          key={i}
          data-cursor={view}
          className="group relative h-[260px] w-[200px] shrink-0 overflow-clip rounded-[20px] md:h-[380px] md:w-[300px] md:rounded-[28px]"
          style={{ backgroundColor: s.color }}
        >
          {s.src && <img src={s.src} alt={s.label} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />}
          <figcaption className="glass absolute bottom-3 left-3 rounded-full px-3 py-1.5 text-xs font-medium text-cocoa">{s.label}</figcaption>
        </figure>
      ))}
    </InfiniteSlider>
  );
}
