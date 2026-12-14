"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { InfiniteSlider } from "./InfiniteSlider";

export type Shot = { src: string | null; label: string; pack: string; color: string };
type Labels = { view: string; close: string; prev: string; next: string };

export function Gallery({ shots, labels }: { shots: Shot[]; labels: Labels }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const swipeX = useRef<number | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  // A short set (one pack) is doubled so one loop is wider than the screen and never shows a gap.
  const items = shots.length < 8 ? [...shots, ...shots] : shots;
  const n = shots.length;
  const step = (d: 1 | -1) => setOpen((i) => (i === null ? i : (i + d + n) % n));
  const shot = open === null ? null : shots[open];

  return (
    <>
      <InfiniteSlider gap={16} duration={items.length * 5} durationOnHover={items.length * 14} className="[mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
        {(copy) =>
          items.map((s, i) => (
            <button
              key={i}
              type="button"
              tabIndex={copy ? -1 : undefined}
              disabled={!s.src}
              data-cursor={labels.view}
              aria-label={`${labels.view}: ${s.label}`}
              onClick={() => {
                setOpen(i % n);
                dialog.current?.showModal();
              }}
              className="group relative h-[220px] w-[170px] shrink-0 overflow-clip rounded-[18px] transition-transform duration-300 active:scale-[0.97] md:h-[300px] md:w-[240px] md:rounded-[24px]"
              style={{ backgroundColor: s.color }}
            >
              {s.src && <img src={s.src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]" />}
              <span className="glass absolute bottom-2.5 left-2.5 rounded-full px-3 py-1.5 text-xs font-medium text-cocoa">{s.label}</span>
            </button>
          ))
        }
      </InfiniteSlider>

      <dialog
        ref={dialog}
        aria-label={shot?.label}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        onTouchStart={(e) => (swipeX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - (swipeX.current ?? 0);
          if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-4 backdrop:bg-cocoa/90 backdrop:backdrop-blur-sm md:p-10"
      >
        <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-4">
          <AnimatePresence mode="wait" initial={false}>
            {shot?.src && (
              <motion.img
                key={open}
                src={shot.src}
                alt={shot.label}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-auto max-h-[78dvh] w-auto max-w-full rounded-[20px] object-contain shadow-2xl"
              />
            )}
          </AnimatePresence>
          <div className="pointer-events-auto flex items-center gap-2 text-cream">
            <button type="button" aria-label={labels.prev} onClick={() => step(-1)} className="grid size-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20">
              ←
            </button>
            <p className="min-w-[160px] text-center text-sm">{shot?.label}</p>
            <button type="button" aria-label={labels.next} onClick={() => step(1)} className="grid size-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20">
              →
            </button>
          </div>
        </div>
        <button
          type="button"
          aria-label={labels.close}
          onClick={() => dialog.current?.close()}
          className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-cream text-lg text-cocoa transition-transform hover:scale-105 md:right-8 md:top-8"
        >
          ✕
        </button>
      </dialog>
    </>
  );
}
