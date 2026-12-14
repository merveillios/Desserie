"use client";
// Glass "View" cursor over elements marked data-cursor="…". Mouse only; off for reduced motion.
import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

export function Cursor() {
  const reduced = useReducedMotion();
  const [label, setLabel] = useState<string | null>(null);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });

  useEffect(() => {
    if (reduced || !matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = (e.target as Element | null)?.closest?.("[data-cursor]");
      // Hide the bubble over real controls so buttons stay obvious.
      const onControl = (e.target as Element | null)?.closest?.("a:not([data-cursor]), button:not([data-cursor]), [role=link]");
      setLabel(el && !onControl ? el.getAttribute("data-cursor") : null);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduced, x, y]);

  if (reduced) return null;
  return (
    <motion.div
      aria-hidden
      className="glass pointer-events-none fixed left-0 top-0 z-[60] grid size-[88px] place-items-center rounded-full font-mono text-[11px] uppercase tracking-[0.12em] text-cocoa"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      animate={{ scale: label ? 1 : 0, opacity: label ? 1 : 0 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
    >
      {label}
    </motion.div>
  );
}
