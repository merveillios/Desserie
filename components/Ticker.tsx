"use client";
import { InfiniteSlider } from "./InfiniteSlider";

/** Film-negative strip: sprocket holes, selling points and pack photos rolling past; slows down on hover. */
export function Ticker({ items, photos }: { items: [string, string][]; photos: { src: string | null }[] }) {
  const frames = photos.filter((p) => p.src);
  return (
    <div className="bg-cocoa text-cream">
      <InfiniteSlider gap={0} duration={items.length * 8} durationOnHover={items.length * 24}>
        {() => (
          // shortcut: the hole pattern restarts at each copy, so one gap per loop is a few px off; invisible at speed.
          <div className="film flex items-center py-[26px] md:py-[30px]">
            {items.map(([big, small], i) => {
              const frame = frames[i % frames.length];
              return (
                <span key={i} className="flex items-center whitespace-nowrap">
                  <span className="flex flex-col px-7 md:px-10">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream/60">
                      {String(i + 1).padStart(2, "0")}A ▸ {small}
                    </span>
                    <span className="mt-1 font-serif text-[30px] italic leading-none md:text-[44px]">{big}</span>
                  </span>
                  {frame && (
                    <img src={frame.src!} alt="" loading="lazy" decoding="async" className="h-16 w-24 rounded-[4px] object-cover saturate-[0.85] md:h-20 md:w-32" />
                  )}
                </span>
              );
            })}
          </div>
        )}
      </InfiniteSlider>
    </div>
  );
}
