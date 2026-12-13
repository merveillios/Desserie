"use client";
// Before/after slider adapted from Motion Primitives "Image Comparison" (21st.dev),
// switched to pointer events and given keyboard support.
import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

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
  const dragging = useRef(false);
  const value = useMotionValue(50);
  const spring = useSpring(value, { stiffness: 400, damping: 40 });
  const clip = useTransform(spring, (v) => `inset(0 0 0 ${v}%)`);
  const left = useTransform(spring, (v) => `${v}%`);

  const pack = packs[packIdx];
  const sample = pack.samples[sampleIdx];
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
        role="slider"
        tabIndex={0}
        aria-label={labels.slider}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pos}
        className="relative aspect-[4/5] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-[28px] sm:aspect-[16/9] md:rounded-[36px]"
        style={{ backgroundColor: pack.color }}
        onPointerDown={(e) => {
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
          e.preventDefault();
        }}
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
        <motion.div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white/80" style={{ left }}>
          <span className="glass absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-sm text-cocoa">↔</span>
        </motion.div>

        {packs.length > 1 && (
          <div role="group" className="glass absolute left-1/2 top-4 flex -translate-x-1/2 gap-1 rounded-full p-1" onPointerDown={(e) => e.stopPropagation()}>
            {packs.map((p, i) => (
              <button
                key={p.name}
                type="button"
                aria-pressed={i === packIdx}
                onClick={() => {
                  setPackIdx(i);
                  setSampleIdx(0);
                }}
                className={`rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors sm:px-5 ${i === packIdx ? "bg-cocoa text-cream" : "text-cocoa hover:bg-white/60"}`}
              >
                {p.name}
              </button>
            ))}
          </div>
        )}

        <span className="glass pointer-events-none absolute bottom-4 left-4 rounded-full px-3.5 py-2 text-xs font-medium text-cocoa">{labels.before}</span>
        <span className="glass pointer-events-none absolute bottom-4 right-4 rounded-full px-3.5 py-2 text-xs font-medium text-cocoa">
          {labels.after} · {pack.name}
        </span>
      </div>

      <div className="mt-6 flex flex-col items-center gap-4">
        <div className="flex gap-3">
          {pack.samples.map((s, i) => (
            <button
              key={s.label}
              type="button"
              aria-label={`${labels.sample}: ${s.label}`}
              aria-pressed={i === sampleIdx}
              onClick={() => setSampleIdx(i)}
              className={`size-16 overflow-hidden rounded-2xl border-2 transition md:size-[72px] ${i === sampleIdx ? "border-cocoa" : "border-transparent opacity-70 hover:opacity-100"}`}
              style={{ backgroundColor: pack.color }}
            >
              {s.before && <img src={s.before} alt="" className="h-full w-full object-cover" />}
            </button>
          ))}
        </div>
        <p className="text-sm text-muted">
          {sample.label} — {labels.hint}
        </p>
      </div>
    </div>
  );
}
