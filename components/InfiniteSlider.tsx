"use client";
// Adapted from Motion Primitives "Infinite Slider" (21st.dev): motion/react instead of
// framer-motion, ResizeObserver instead of react-use-measure, second copy hidden from screen readers.
import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";

export function InfiniteSlider({
  children,
  gap = 16,
  duration = 40,
  durationOnHover,
  className = "",
}: {
  /** Called twice: once for the real items, once for the hidden copy that makes the loop seamless. */
  children: (copy: boolean) => React.ReactNode;
  gap?: number;
  /** Seconds for one full loop. */
  duration?: number;
  /** Seconds per loop while hovered: a larger number eases it down instead of stopping dead. */
  durationOnHover?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [current, setCurrent] = useState(duration);
  const [easing, setEasing] = useState(false);
  const [key, setKey] = useState(0);
  const x = useMotionValue(0);
  const still = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (still || !width) return;
    const to = -(width + gap) / 2; // one copy plus its trailing gap
    const controls = easing
      ? animate(x, [x.get(), to], {
          ease: "linear",
          duration: current * Math.abs((x.get() - to) / (width + gap)),
          onComplete: () => {
            setEasing(false);
            setKey((k) => k + 1);
          },
        })
      : animate(x, [0, to], { ease: "linear", duration: current, repeat: Infinity, repeatType: "loop", repeatDelay: 0 });
    return controls.stop;
  }, [key, x, current, width, gap, easing, still]);

  const hover = durationOnHover
    ? {
        onHoverStart: () => {
          setEasing(true);
          setCurrent(durationOnHover);
        },
        onHoverEnd: () => {
          setEasing(true);
          setCurrent(duration);
        },
      }
    : {};

  return (
    <div className={`overflow-clip ${className}`}>
      <motion.div ref={ref} className="flex w-max" style={{ x, gap }} {...hover}>
        {children(false)}
        <div aria-hidden className="contents">
          {children(true)}
        </div>
      </motion.div>
    </div>
  );
}
