"use client";
// Before/after slider adapted from Motion Primitives "Image Comparison" (21st.dev),
// switched to pointer events and given keyboard support, an intro sweep and crossfades.
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform, type AnimationPlaybackControls } from "motion/react";

export type ComparePack = {
  name: string;
  color: string;
  samples: { before: string | null; after: string | null; label: string }[];
};

type Labels = { before: string; after: string; slider: string; hint: string; sample: string };

export function Compare({ packs, labels, className = "" }: { packs: ComparePack[]; labels: Labels; className?: string }) {
  const [packIdx, setPackIdx] = useState(0);
  const [sampleIdx, setSampleIdx] = useState(0);
  const [pos, setPos] = useState(50);
  const [touched, setTouched] = useState(false);
  const dragging = useRef(false);
  const frame = useRef<HTMLDivElement>(null);
  const sweep = useRef<AnimationPlaybackControls | null>(null);
  const inView = useInView(frame, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const value = useMotionValue(50);
  const spring = useSpring(value, { stiffness: 400, damping: 40 });
  const clip = useTransform(spring, (v) => `inset(0 0 0 ${v}%)`);
  const left = useTransform(spring, (v) => `${v}%`);
  // Each label fades out as its side gets covered.
  const beforeOpacity = useTransform(spring, [4, 18], [0, 1]);
  const afterOpacity = useTransform(spring, [82, 96], [1, 0]);

  // First time the slider is on screen, sweep it once so people see it moves.
  useEffect(() => {
    if (!inView || reduced) return;
    sweep.current = animate(value, [50, 24, 76, 50], { duration: 2.4, ease: "easeInOut", delay: 0.3 });
    return () => sweep.current?.stop();
  }, [inView, reduced, value]);

  const pack = packs[packIdx];
  const sample = pack.samples[sampleIdx];
  const take = () => {
    sweep.current?.stop();
    setTouched(true);
  };
  const set = (v: number) => {
    const p = Math.min(100, Math.max(0, v));
    value.set(p);
    setPos(Math.round(p));
  };
  const fromPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    set(((e.clientX - r.left) / r.width) * 100);
  };

  return (
    <div className={className}>
      <div
        ref={frame}
        role="slider"
        tabIndex={0}
        aria-label={labels.slider}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pos}
        className="relative aspect-[4/5] w-full cursor-ew-resize touch-pan-y select-none overflow-clip rounded-[24px] sm:aspect-[3/2] md:rounded-[32px]"
        style={{ backgroundColor: pack.color }}
        onPointerDown={(e) => {
          take();
          dragging.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          fromPointer(e);
        }}
        onPointerMove={(e) => dragging.current && fromPointer(e)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") set(pos - 5);
          else if (e.key === "ArrowRight") set(pos + 5);
          else return;
          take();
          e.preventDefault();
        }}
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={`${packIdx}-${sampleIdx}`}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {sample.before && <img src={sample.before} alt={`${labels.before}: ${sample.label}`} draggable={false} className="absolute inset-0 h-full w-full object-cover" />}
            {sample.after && (
              <motion.img
                src={sample.after}
                alt={`${labels.after} · ${pack.name}: ${sample.label}`}
                draggable={false}
                className="absolute inset-0 h-full w-full object-cover"
                style={{ clipPath: clip }}
              />
            )}
          </motion.div>
        </AnimatePresence>

        <motion.div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white/90" style={{ left }}>
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            {!touched && !reduced && <span className="absolute inset-0 animate-ping rounded-full bg-white/60" />}
            <span className="glass relative grid size-11 place-items-center rounded-full text-sm text-cocoa">↔</span>
          </span>
        </motion.div>

        {packs.length > 1 && (
          <div role="group" className="glass absolute left-1/2 top-3 flex -translate-x-1/2 gap-1 rounded-full p-1" onPointerDown={(e) => e.stopPropagation()}>
            {packs.map((p, i) => (
              <button
                key={p.name}
                type="button"
                aria-pressed={i === packIdx}
                onClick={() => {
                  setPackIdx(i);
                  setSampleIdx(0);
                }}
                className={`relative rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors sm:px-5 ${i === packIdx ? "text-cream" : "text-cocoa hover:bg-white/60"}`}
              >
                {i === packIdx && <motion.span layoutId="compare-pack" className="absolute inset-0 rounded-full bg-cocoa" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                <span className="relative">{p.name}</span>
              </button>
            ))}
          </div>
        )}

        <motion.span style={{ opacity: beforeOpacity }} className="glass pointer-events-none absolute bottom-3 left-3 rounded-full px-3 py-1.5 text-xs font-medium text-cocoa">
          {labels.before}
        </motion.span>
        <motion.span style={{ opacity: afterOpacity }} className="glass pointer-events-none absolute bottom-3 right-3 rounded-full px-3 py-1.5 text-xs font-medium text-cocoa">
          {labels.after} · {pack.name}
        </motion.span>
      </div>

      <div className="mt-5 flex flex-col items-center gap-3">
        <div className="flex gap-3">
          {pack.samples.map((s, i) => (
            <button
              key={s.label}
              type="button"
              aria-label={`${labels.sample}: ${s.label}`}
              aria-pressed={i === sampleIdx}
              onClick={() => setSampleIdx(i)}
              className={`size-14 overflow-clip rounded-2xl border-2 transition duration-300 active:scale-95 md:size-16 ${i === sampleIdx ? "border-cocoa" : "border-transparent opacity-70 hover:opacity-100"}`}
              style={{ backgroundColor: pack.color }}
            >
              {s.before && <img src={s.before} alt="" className="h-full w-full object-cover" />}
            </button>
          ))}
        </div>
        <p className="text-center text-sm text-muted">
          {sample.label} — {labels.hint}
        </p>
      </div>
    </div>
  );
}
